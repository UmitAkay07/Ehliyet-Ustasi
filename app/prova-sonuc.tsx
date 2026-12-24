import React, { useMemo, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Screen, ScreenHeader, Button, Card, ProgressBar, ProgressRing, ConfirmDialog } from "@/components/ui";
import type { DialogButton } from "@/components/ui";
import { SoruBileseni } from "@/components/SoruBileseni";
import { EgitmenAvatar } from "@/components/KonuKapakSahnesi";
import { dersEgitmeni } from "@/animations/konuKapakMotoru";
import { useTheme } from "@/theme";
import { provaDetayAl } from "@/utils/provaSonuc";
import { usePuanIstegiTetikle } from "@/store/usePuanIstegi";
import { DERSLER } from "@/data/dersler";
import { konuBul } from "@/data/konular";
import { sorularByKonu } from "@/data/sorular";
import { konuKaybiHesapla } from "@/utils/provaAnaliz";
import type { DersId } from "@/types";
import ViewShot from "react-native-view-shot";
import * as Sharing from "expo-sharing";

type IncelemeFiltre = "hepsi" | "hatali";

export default function ProvaSonucScreen() {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const router = useRouter();
  const detay = useMemo(() => provaDetayAl(), []);
  const viewShotRef = React.useRef<ViewShot>(null);
  const [dialog, setDialog] = useState<{ title: string; message?: string; buttons: DialogButton[] } | null>(null);
  const [incelemeFiltre, setIncelemeFiltre] = useState<IncelemeFiltre>("hepsi");
  const bilgiVer = (title: string, message: string) => setDialog({ title, message, buttons: [{ text: "Tamam" }] });

  const paylas = async () => {
    try {
      if (!viewShotRef.current?.capture) {
        bilgiVer("Paylaşım", "Sonuç görseli henüz hazır değil. Biraz sonra tekrar dene.");
        return;
      }
      const uri = await viewShotRef.current.capture();
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        bilgiVer("Paylaşım", "Bu cihazda paylaşım desteklenmiyor.");
        return;
      }
      await Sharing.shareAsync(uri, {
        dialogTitle: "Sınav Sonucumu Paylaş",
        mimeType: "image/jpeg",
      });
    } catch (err) {
      console.error("Paylaşım hatası:", err);
      bilgiVer("Paylaşım", "Sonuç paylaşılamadı. Lütfen tekrar dene.");
    }
  };

  const dersOzet = useMemo(() => {
    if (!detay) return [];
    return DERSLER.map((ders) => {
      let dogru = 0;
      let toplam = 0;
      detay.sorular.forEach((soru, i) => {
        if (soru.dersId === (ders.id as DersId)) {
          toplam += 1;
          if (detay.cevaplar[i] === soru.dogruIndex) dogru += 1;
        }
      });
      const oran = toplam > 0 ? dogru / toplam : 0;
      return { ders, dogru, toplam, oran };
    });
  }, [detay]);

  // Hangi konulardan kaç puan kaybedildi (en çok kayıptan başlayarak, en fazla 5)
  const kayipKonular = useMemo(
    () => (detay ? konuKaybiHesapla(detay.sorular, detay.cevaplar).slice(0, 5) : []),
    [detay]
  );

  // Soru inceleme listesi: orijinal sıra numarasını koruyarak isteğe göre yalnızca yanlış/boşları süzer
  const incelemeListesi = useMemo(() => {
    if (!detay) return [];
    const hepsi = detay.sorular.map((soru, i) => ({
      soru,
      cevap: detay.cevaplar[i],
      siraNo: i + 1,
      dogruMu: detay.cevaplar[i] === soru.dogruIndex,
    }));
    if (incelemeFiltre === "hatali") return hepsi.filter((x) => !x.dogruMu);
    return hepsi;
  }, [detay, incelemeFiltre]);

  // Baraj altında kalan adaydan puan istenmez
  usePuanIstegiTetikle(detay?.gecti === true);

  if (!detay) {
    return (
      <Screen>
        <ScreenHeader title="Sonuç" showBack={false} />
        <Card>
          <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted }}>
            Sonuç verisi bellekte bulunamadı. Uygulama yeniden başlatılmış olabilir. Lütfen yeni bir prova başlatın.
          </Text>
        </Card>
        <Button label="Ana Sayfa" onPress={() => router.replace("/(tabs)")} />
      </Screen>
    );
  }

  const oran = detay.puan / 100;
  const enZayifKonu = kayipKonular[0] ?? null;
  const enZayifKonuDetay = enZayifKonu ? konuBul(enZayifKonu.konuId) : undefined;
  const enZayifEgitmen = enZayifKonu ? dersEgitmeni(enZayifKonu.dersId as DersId) : null;
  const hataliSayisi = detay.yanlis + detay.bos;

  // Soru incelemesinin üstündeki her şey listenin başlığı olur
  const ust = (
    <View style={{ gap: spacing.lg, paddingBottom: spacing.lg }}>
      <ScreenHeader title="Prova Sonucun" showBack={false} />

      <ViewShot ref={viewShotRef} options={{ format: "jpg", quality: 0.9 }}>
        <View style={{ backgroundColor: colors.background, paddingBottom: spacing.md, paddingTop: spacing.sm }}>
          <View style={{ alignItems: "center", marginBottom: spacing.xl }}>
            <Text style={{ color: colors.textFaint, fontSize: 11, fontFamily: fontFamily.bold, letterSpacing: 1 }}>
              EHLİYET USTASI · SINAV PROVASI
            </Text>
          </View>
          <View style={{ alignItems: "center", gap: spacing.lg }}>
            <ProgressRing
              progress={oran}
              size={150}
              strokeWidth={10}
              label={`${detay.puan}`}
              sublabel="puan / 100"
              color={detay.gecti ? colors.success : colors.danger}
            />
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Ionicons
                name={detay.gecti ? "checkmark-circle" : "close-circle"}
                size={20}
                color={detay.gecti ? colors.success : colors.danger}
              />
              <Text
                style={{
                  color: detay.gecti ? colors.success : colors.danger,
                  fontSize: fontSize.lg,
                  fontFamily: fontFamily.extrabold,
                }}
              >
                {detay.gecti ? "Tebrikler, geçtin!" : "Baraj altında kaldın"}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: spacing.xl, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border, width: "100%", justifyContent: "center" }}>
              <View style={{ alignItems: "center" }}>
                <Text style={{ color: colors.text, fontSize: fontSize.xl, fontFamily: fontFamily.extrabold }}>
                  {detay.dogru}
                </Text>
                <Text style={{ color: colors.textFaint, fontSize: fontSize.xs, fontFamily: fontFamily.bold }}>Doğru</Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={{ color: colors.text, fontSize: fontSize.xl, fontFamily: fontFamily.extrabold }}>
                  {detay.yanlis}
                </Text>
                <Text style={{ color: colors.textFaint, fontSize: fontSize.xs, fontFamily: fontFamily.bold }}>Yanlış</Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={{ color: colors.text, fontSize: fontSize.xl, fontFamily: fontFamily.extrabold }}>
                  {detay.bos}
                </Text>
                <Text style={{ color: colors.textFaint, fontSize: fontSize.xs, fontFamily: fontFamily.bold }}>Boş</Text>
              </View>
            </View>
          </View>
        </View>
      </ViewShot>

      <Button
        label="Sonucumu Paylaş"
        icon="share-social"
        variant="primary"
        onPress={paylas}
      />

      {/* Eğitmen Koçluk Kartı: En çok puan kaybedilen konuya tek tıkla yönlendirme */}
      {enZayifKonu && enZayifEgitmen ? (
        <View
          style={{
            backgroundColor: colors.primarySoft,
            borderRadius: radius.lg,
            borderWidth: 1.5,
            borderColor: colors.primary,
            padding: spacing.md,
            gap: spacing.md,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
            <EgitmenAvatar id={enZayifEgitmen.id} boyut={42} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ color: colors.primary, fontSize: 11.5, fontFamily: fontFamily.extrabold }}>
                {enZayifEgitmen.adEkli} Çalışma Önerisi
              </Text>
              <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.bold, lineHeight: 20 }}>
                En çok "{enZayifKonuDetay?.baslik ?? enZayifKonu.konuId}" konusunda puan kaybettin (−{enZayifKonu.kayipPuan} puan). Hemen eksiklerini kapat!
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: spacing.sm }}>
            <Pressable
              onPress={() => router.push(`/konu/${enZayifKonu.konuId}`)}
              style={({ pressed }) => ({
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                paddingVertical: 10,
                borderRadius: radius.md,
                backgroundColor: colors.primary,
                opacity: pressed ? 0.8 : 1,
              })}
            >
              <Ionicons name="book" size={15} color={colors.onPrimary} />
              <Text style={{ color: colors.onPrimary, fontSize: 12.5, fontFamily: fontFamily.extrabold }}>
                Konuyu Oku
              </Text>
            </Pressable>
            {sorularByKonu(enZayifKonu.konuId).length > 0 ? (
              <Pressable
                onPress={() => router.push(`/test/${enZayifKonu.konuId}`)}
                style={({ pressed }) => ({
                  flex: 1,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  paddingVertical: 10,
                  borderRadius: radius.md,
                  backgroundColor: colors.surface,
                  borderWidth: 1,
                  borderColor: colors.primary,
                  opacity: pressed ? 0.8 : 1,
                })}
              >
                <Ionicons name="clipboard" size={15} color={colors.primary} />
                <Text style={{ color: colors.primary, fontSize: 12.5, fontFamily: fontFamily.extrabold }}>
                  Testini Çöz
                </Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      ) : null}

      {/* Derslere Göre Başarı Analizi (ilerleme çubuklu) */}
      <View style={{ gap: spacing.sm }}>
        <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
          Derslere Göre Performans
        </Text>
        <View
          style={{
            backgroundColor: colors.surfaceAlt,
            borderRadius: radius.lg,
            borderWidth: 1,
            borderColor: colors.border,
            padding: spacing.md,
            gap: spacing.md,
          }}
        >
          {dersOzet.map(({ ders, dogru, toplam, oran: dersOran }) => {
            const yuzde = Math.round(dersOran * 100);
            const zayif = yuzde < 70;
            return (
              <View key={ders.id} style={{ gap: 5 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: ders.renk }} />
                  <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold, flex: 1 }}>
                    {ders.kisaAd}
                  </Text>
                  <Text style={{ color: colors.textMuted, fontSize: 12, fontFamily: fontFamily.bold }}>
                    {dogru}/{toplam}
                  </Text>
                  <Text
                    style={{
                      color: zayif ? colors.danger : colors.success,
                      fontSize: 12,
                      fontFamily: fontFamily.extrabold,
                      minWidth: 38,
                      textAlign: "right",
                    }}
                  >
                    %{yuzde}
                  </Text>
                </View>
                <ProgressBar progress={dersOran} color={zayif ? colors.danger : ders.renk} height={5} />
              </View>
            );
          })}
        </View>
      </View>

      {/* Puan Kaybedilen Konular — Tek Tıkla Konu Oku veya Test Çöz */}
      <View style={{ gap: spacing.sm }}>
        <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
          Eksik Konularına Hemen Çalış
        </Text>
        {kayipKonular.length === 0 ? (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.sm,
              padding: spacing.md,
              borderRadius: radius.lg,
              backgroundColor: colors.successSoft,
              borderWidth: 1,
              borderColor: colors.success,
            }}
          >
            <Ionicons name="trophy" size={20} color={colors.success} />
            <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.bold, flex: 1 }}>
              Hiç puan kaybetmedin, kusursuz bir prova!
            </Text>
          </View>
        ) : (
          kayipKonular.map((k) => {
            const konu = konuBul(k.konuId);
            const ders = DERSLER.find((d) => d.id === k.dersId);
            const konuSoruSayisi = sorularByKonu(k.konuId).length;
            return (
              <View
                key={k.konuId}
                style={{
                  backgroundColor: colors.surfaceAlt,
                  borderRadius: radius.lg,
                  borderWidth: 1,
                  borderColor: colors.border,
                  padding: spacing.md,
                  gap: spacing.sm,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: ders?.renk ?? colors.primary }} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }} numberOfLines={2}>
                      {konu?.baslik ?? k.konuId}
                    </Text>
                    <Text style={{ color: colors.textFaint, fontSize: 11.5, fontFamily: fontFamily.semibold, marginTop: 1 }}>
                      {k.yanlis} yanlış · {k.bos} boş ({k.toplam} sorudan)
                    </Text>
                  </View>
                  <View
                    style={{
                      paddingHorizontal: 9,
                      paddingVertical: 3,
                      borderRadius: radius.pill,
                      backgroundColor: colors.dangerSoft,
                    }}
                  >
                    <Text style={{ color: colors.danger, fontSize: 12, fontFamily: fontFamily.extrabold }}>
                      −{k.kayipPuan} p
                    </Text>
                  </View>
                </View>

                <View style={{ flexDirection: "row", gap: spacing.sm }}>
                  <Pressable
                    onPress={() => router.push(`/konu/${k.konuId}`)}
                    accessibilityRole="button"
                    accessibilityLabel={`${konu?.baslik ?? k.konuId} konusunu oku`}
                    style={({ pressed }) => ({
                      flex: 1,
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 5,
                      paddingVertical: 8,
                      borderRadius: radius.md,
                      backgroundColor: colors.surface,
                      borderWidth: 1,
                      borderColor: colors.border,
                      opacity: pressed ? 0.7 : 1,
                    })}
                  >
                    <Ionicons name="book-outline" size={14} color={colors.primary} />
                    <Text style={{ color: colors.text, fontSize: 12, fontFamily: fontFamily.extrabold }}>
                      Konuyu Oku
                    </Text>
                  </Pressable>
                  {konuSoruSayisi > 0 ? (
                    <Pressable
                      onPress={() => router.push(`/test/${k.konuId}`)}
                      accessibilityRole="button"
                      accessibilityLabel={`${konu?.baslik ?? k.konuId} testini çöz`}
                      style={({ pressed }) => ({
                        flex: 1,
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 5,
                        paddingVertical: 8,
                        borderRadius: radius.md,
                        backgroundColor: colors.surface,
                        borderWidth: 1,
                        borderColor: colors.border,
                        opacity: pressed ? 0.7 : 1,
                      })}
                    >
                      <Ionicons name="clipboard-outline" size={14} color={ders?.renk ?? colors.primary} />
                      <Text style={{ color: colors.text, fontSize: 12, fontFamily: fontFamily.extrabold }}>
                        Test Çöz ({konuSoruSayisi})
                      </Text>
                    </Pressable>
                  ) : null}
                </View>
              </View>
            );
          })
        )}
      </View>

      <Button
        label="Yanlışları Hata Defterinden Tekrar Et"
        icon="refresh-circle"
        variant="secondary"
        onPress={() => router.replace("/hatalar")}
      />
      <Button label="Ana Sayfaya Dön" icon="home" onPress={() => router.replace("/(tabs)")} />

      {/* Soru İncelemesi başlığı + Sadece Hatalılar filtresi */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: spacing.md, gap: spacing.sm }}>
        <Text style={{ color: colors.text, fontSize: fontSize.lg, fontFamily: fontFamily.extrabold }}>
          Soru İncelemesi
        </Text>
        {hataliSayisi > 0 ? (
          <View style={{ flexDirection: "row", gap: 6 }}>
            {[
              { id: "hepsi" as IncelemeFiltre, ad: `Tümü (${detay.sorular.length})` },
              { id: "hatali" as IncelemeFiltre, ad: `Hatalı (${hataliSayisi})` },
            ].map((f) => {
              const aktif = incelemeFiltre === f.id;
              return (
                <Pressable
                  key={f.id}
                  onPress={() => setIncelemeFiltre(f.id)}
                  hitSlop={4}
                  accessibilityRole="button"
                  accessibilityState={{ selected: aktif }}
                  style={{
                    paddingHorizontal: 10,
                    minHeight: 36,
                    justifyContent: "center",
                    borderRadius: radius.pill,
                    backgroundColor: aktif ? colors.primary : colors.surfaceAlt,
                    borderWidth: 1,
                    borderColor: aktif ? colors.primary : colors.border,
                  }}
                >
                  <Text
                    style={{
                      color: aktif ? colors.onPrimary : colors.textMuted,
                      fontSize: 11,
                      fontFamily: fontFamily.extrabold,
                    }}
                  >
                    {f.ad}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </View>
    </View>
  );

  // 50 soru (ve içlerindeki sahneler) bir arada çizilmez: ekrana yaklaştıkça parça parça çizilir,
  // uzaklaşanlar bırakılır. Sahneler kendiliğinden oynamaz, dokununca oynar (zayıf telefonda kaydırma takılmasın).
  return (
    <Screen scroll={false} padded={false}>
      <FlatList
        data={incelemeListesi}
        keyExtractor={(item) => `${item.soru.id}-${item.siraNo}`}
        ListHeaderComponent={ust}
        renderItem={({ item }) => (
          <SoruBileseni
            soru={item.soru}
            secilenIndex={item.cevap}
            cevaplandi
            geriBildirimGoster
            onSecim={() => {}}
            siraNo={item.siraNo}
            toplam={detay.sorular.length}
            sahneOtomatik={false}
            tohum={detay.tohum ?? 0}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.xxl }} />}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxxl }}
        showsVerticalScrollIndicator={false}
        initialNumToRender={2}
        maxToRenderPerBatch={3}
        windowSize={7}
        style={{ flex: 1 }}
      />

      <ConfirmDialog
        visible={dialog != null}
        onRequestClose={() => setDialog(null)}
        title={dialog?.title ?? ""}
        message={dialog?.message}
        buttons={dialog?.buttons ?? [{ text: "Tamam" }]}
      />
    </Screen>
  );
}
