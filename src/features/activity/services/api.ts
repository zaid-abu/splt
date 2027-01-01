import { supabase } from "@/shared/api/supabase/client";
import type { Activity } from "@/shared/model";
import { mapActivity, toActivityInsert, type ActivityRow } from "@/shared/api/mappers";

const activitySelect =
  "*, user:users(*), group:groups(*), expense:expenses(*), settlement:settlements(*, fromUser:users!from_user_id(*), toUser:users!to_user_id(*))";

export const activitiesApi = {
  async fetchActivities(userId: string): Promise<Activity[]> {
    const { data, error } = await supabase
      .from("activities")
      .select(activitySelect)
      .eq("user_id", userId)
      .order("date", { ascending: false })
      .returns<ActivityRow[]>();

    if (error) throw error;
    return data?.map(mapActivity) ?? [];
  },

  async logActivity(activityData: Partial<Activity>): Promise<Activity> {
    const { data, error } = await supabase
      .from("activities")
      .insert(toActivityInsert(activityData))
      .select(activitySelect)
      .single()
      .returns<ActivityRow>();

    if (error) throw error;
    return mapActivity(data);
  },

  async deleteActivity(activityId: string): Promise<void> {
    const { error } = await supabase.from("activities").delete().eq("id", activityId);
    if (error) throw error;
  },
};
