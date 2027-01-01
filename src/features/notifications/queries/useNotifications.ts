import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/shared/api/supabase/client";
import { queryKeys } from "@/shared/query/keys";
import { mapNotification } from "@/shared/api/mappers";
import type { Tables } from "@/shared/api/supabase/database.types";

export function useNotifications(userId?: string) {
  return useQuery({
    queryKey: queryKeys.notifications(userId),
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("recipient_id", userId)
        .is("read_at", null)
        .order("created_at", { ascending: false });

      if (error) throw error;

      return (data ?? []).map((row) => mapNotification(row as Tables<"notifications">));
    },
    enabled: !!userId,
  });
}
