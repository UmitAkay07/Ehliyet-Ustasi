import { useCallback } from "react";
import { useRouter } from "expo-router";

/** Geri döner; uygulama doğrudan bir bağlantıyla açıldıysa geri gidecek sayfa yoktur, o zaman ana sayfaya gider */
export function useGeriDon(): () => void {
  const router = useRouter();
  return useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)");
  }, [router]);
}
