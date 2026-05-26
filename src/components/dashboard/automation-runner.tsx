"use client";

import { useEffect, useRef } from "react";
import { useAuth } from "@/hooks/use-auth";
import { checkAndPublishDuePosts, runAISurvivalRefill } from "@/lib/automation";
import { supabase } from "@/lib/supabase";

export default function AutomationRunner() {
  const { user, instagramConnected } = useAuth();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isRunningRef = useRef(false);

  useEffect(() => {
    if (!user || !instagramConnected) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const runAutomationCycle = async () => {
      if (isRunningRef.current) return;
      isRunningRef.current = true;
      
      try {
        // 1. Fetch user's profile config
        const { data: profile, error } = await supabase
          .from("profiles")
          .select("ghost_mode_config")
          .eq("id", user.id)
          .single();

        if (error) {
          console.error("Error fetching automation config:", error);
          isRunningRef.current = false;
          return;
        }

        const config = profile?.ghost_mode_config || {
          enabled: true,
          inactivityThresholdDays: 3,
          preserveHashtags: true,
        };

        // 2. Publish due posts
        const publishedIds = await checkAndPublishDuePosts(user.id);
        
        // 3. Run AI survival check if Ghost Mode is active
        let resurrectedPost = null;
        if (config.enabled) {
          resurrectedPost = await runAISurvivalRefill(
            user.id,
            config.inactivityThresholdDays || 3,
            config.preserveHashtags !== false
          );
        }

        // If something changed, notify components to refresh
        if (publishedIds.length > 0 || resurrectedPost) {
          window.dispatchEvent(new Event("automation_run"));
        }
      } catch (err) {
        console.error("Failed to run automation cycle:", err);
      } finally {
        isRunningRef.current = false;
      }
    };

    // Run immediately on load
    runAutomationCycle();

    // Run every 15 seconds (aligned with 'Auto-refreshes every 15s')
    intervalRef.current = setInterval(runAutomationCycle, 15000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [user, instagramConnected]);

  return null; // Silent runner
}
