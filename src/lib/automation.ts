import { supabase } from "@/lib/supabase";

const REMIX_TEMPLATES = [
  {
    hook: "POV: You finally found the ultimate creator playbook... 🚀",
    cta: "Type 'SYSTEM' below and I'll DM you the access link! 📥"
  },
  {
    hook: "This is the automation system you didn't know you needed. 🧠",
    cta: "Save this post so you don't lose it! 💾"
  },
  {
    hook: "Let's be real for a second... 👇",
    cta: "What's your biggest bottleneck? Let me know in the comments! 💬"
  },
  {
    hook: "The hard truth about creator burnout: 🧵",
    cta: "Share this with a creator who needs to scale their systems. ✈️"
  },
  {
    hook: "A quick reminder for anyone building in public right now: ✨",
    cta: "Follow @GhostFlow for more daily automation strategies! 🔔"
  }
];

export function remixCaption(originalCaption: string, hashtags: string[], preserveHashtags: boolean): string {
  // Strip common hashtags from original caption to avoid duplicates
  let cleanCaption = originalCaption
    .replace(/#\w+/g, "")
    .trim();

  // Pick a random template
  const template = REMIX_TEMPLATES[Math.floor(Math.random() * REMIX_TEMPLATES.length)];

  // Assemble remixed caption
  let remixed = `${template.hook}\n\n${cleanCaption}\n\n${template.cta}`;

  // Append hashtags if requested
  if (preserveHashtags && hashtags && hashtags.length > 0) {
    const hashtagString = hashtags
      .map(tag => `#${tag.replace(/^#/, "")}`)
      .join(" ");
    remixed += `\n\n${hashtagString}`;
  }

  return remixed;
}

export async function checkAndPublishDuePosts(userId: string) {
  const nowStr = new Date().toISOString();
  
  // 1. Fetch scheduled posts that are due
  const { data: duePosts, error: fetchError } = await supabase
    .from("scheduled_posts")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "scheduled")
    .lte("scheduled_at", nowStr);

  if (fetchError) {
    console.error("Error fetching due posts:", fetchError);
    return [];
  }

  if (!duePosts || duePosts.length === 0) {
    return [];
  }

  const publishedIds: string[] = [];

  for (const post of duePosts) {
    // 2. Mark as posted
    const { error: updateError } = await supabase
      .from("scheduled_posts")
      .update({ status: "posted" })
      .eq("id", post.id);

    if (updateError) {
      console.error(`Error updating post status for ${post.id}:`, updateError);
      continue;
    }

    publishedIds.push(post.id);

    // 3. Insert success log
    const { error: logError } = await supabase
      .from("survival_logs")
      .insert({
        user_id: userId,
        action: "Post Published",
        description: `Successfully published scheduled ${post.type} content to Instagram: "${post.caption.slice(0, 35)}..."`,
        status: "success",
        post_id: post.id
      });

    if (logError) {
      console.error("Error creating publication log:", logError);
    }
  }

  return publishedIds;
}

export async function runAISurvivalRefill(userId: string, inactivityDays: number, preserveHashtags: boolean) {
  // 1. Check current scheduled queue size (future posts)
  const nowStr = new Date().toISOString();
  const { count, error: countError } = await supabase
    .from("scheduled_posts")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("status", "scheduled")
    .gt("scheduled_at", nowStr);

  if (countError) {
    console.error("Error counting queue size:", countError);
    return null;
  }

  const queueCount = count || 0;

  // If queue is healthy (>= 3 posts), do nothing
  if (queueCount >= 3) {
    return null;
  }

  // 2. If queue is low, we need to resurrect content!
  // Fetch evergreen items from vault
  let { data: vaultItems, error: vaultError } = await supabase
    .from("vault_items")
    .select("*")
    .eq("user_id", userId)
    .eq("is_evergreen", true)
    .order("performance_score", { ascending: false });

  if (vaultError) {
    console.error("Error fetching evergreen items:", vaultError);
    return null;
  }

  // Fallback to all items if no evergreen items exist
  if (!vaultItems || vaultItems.length === 0) {
    const { data: allItems, error: fallbackError } = await supabase
      .from("vault_items")
      .select("*")
      .eq("user_id", userId)
      .order("performance_score", { ascending: false });

    if (fallbackError) {
      console.error("Error fetching fallback vault items:", fallbackError);
      return null;
    }
    
    vaultItems = allItems || [];
  }

  // If vault is completely empty, log a warning
  if (vaultItems.length === 0) {
    const { data: existingWarningLog } = await supabase
      .from("survival_logs")
      .select("*")
      .eq("user_id", userId)
      .eq("action", "Queue Health Warning")
      .order("timestamp", { ascending: false })
      .limit(1);

    // Only log once every hour to avoid spamming
    const oneHour = 60 * 60 * 1000;
    const shouldLog = !existingWarningLog || existingWarningLog.length === 0 || 
      (new Date().getTime() - new Date(existingWarningLog[0].timestamp).getTime()) > oneHour;

    if (shouldLog) {
      await supabase.from("survival_logs").insert({
        user_id: userId,
        action: "Queue Health Warning",
        description: `Posting queue is running low (${queueCount} scheduled posts remaining), but Content Vault is empty. Ghost Mode cannot auto-refill.`,
        status: "warning"
      });
    }
    return null;
  }

  // Sort vault items to find the best candidate:
  // Sort by used_count ascending, then performance_score descending
  const candidate = [...vaultItems].sort((a, b) => {
    if ((a.used_count || 0) !== (b.used_count || 0)) {
      return (a.used_count || 0) - (b.used_count || 0);
    }
    return (b.performance_score || 0) - (a.performance_score || 0);
  })[0];

  // 3. Calculate scheduling time:
  // Find the scheduled_at time of the last scheduled post.
  const { data: latestPost, error: latestPostError } = await supabase
    .from("scheduled_posts")
    .select("scheduled_at")
    .eq("user_id", userId)
    .eq("status", "scheduled")
    .order("scheduled_at", { ascending: false })
    .limit(1);

  let newScheduleDate = new Date();
  if (latestPost && latestPost.length > 0) {
    newScheduleDate = new Date(latestPost[0].scheduled_at);
    // Add 24 hours to the last scheduled post
    newScheduleDate.setHours(newScheduleDate.getHours() + 24);
  } else {
    // If no posts are scheduled, schedule it 12 hours from now
    newScheduleDate.setHours(newScheduleDate.getHours() + 12);
  }

  // 4. Remix caption
  const originalCaption = candidate.default_caption || "";
  const hashtags = candidate.tags || [];
  const remixed = remixCaption(originalCaption, hashtags, preserveHashtags);

  // 5. Insert new scheduled post
  const { data: newPost, error: insertError } = await supabase
    .from("scheduled_posts")
    .insert({
      user_id: userId,
      vault_item_id: candidate.id,
      caption: remixed,
      hashtags: hashtags,
      scheduled_at: newScheduleDate.toISOString(),
      status: "scheduled",
      type: candidate.media_type,
      thumbnail_url: candidate.thumbnail_url || null
    })
    .select()
    .single();

  if (insertError) {
    console.error("Error scheduling resurrected post:", insertError);
    return null;
  }

  // 6. Increment used_count of the vault item
  await supabase
    .from("vault_items")
    .update({ used_count: (candidate.used_count || 0) + 1 })
    .eq("id", candidate.id);

  // 7. Write survival log
  await supabase.from("survival_logs").insert({
    user_id: userId,
    action: "Content Resurrected",
    description: `Evergreen asset "${candidate.title}" resurrected with AI caption remix. Queued for auto-publish on ${newScheduleDate.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}.`,
    status: "success",
    post_id: newPost.id
  });

  return newPost;
}
