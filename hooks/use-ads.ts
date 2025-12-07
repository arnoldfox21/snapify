import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { API_URLS } from "@/lib/constants";

export interface Ad {
  id: string;
  placement_key: string;
  ad_code: string;
  status: 'active' | 'inactive';
}

export const useActiveAds = () => {
  return useQuery({
    queryKey: ['active-ads'],
    queryFn: async () => {
      const response = await axios.get(`${API_URLS.default}/api/ads`);
      return response.data as Ad[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000,   // 10 minutes
    refetchOnWindowFocus: false,
  });
};
