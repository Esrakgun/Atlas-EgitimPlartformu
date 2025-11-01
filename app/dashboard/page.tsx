import LineMulti from "../charts/LineMulti";
import BarStacked from "../charts/BarStacked";
import DonutChart from "../charts/DonutChart";
import RadarScore from "../charts/RadarScore";
import RadialGauge from "../charts/RadialGauge";
import AreaSmooth from "../charts/AreaSmooth";
import Card from "../components/Card";

import {
  weeklyLogins,
  monthlyBar,
  deviceDonut,
  scoreRadar,
  completionGauge,
  areaSeries,
} from "../data/MockData";

export default function DashboardPage() {
  return (
    <main className="space-y-6">
      {/* Üst metrik kartları */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card>
          <div className="text-sm text-(--muted)">Aktif Öğrenci (Şu An)</div>
          <div className="text-3xl font-semibold mt-2 text-(--muted)">128</div>
        </Card>
        <Card>
          <div className="text-sm text-(--muted)">Haftalık Devam Eden Öğrenci</div>
          <div className="text-3xl font-semibold mt-2 text-(--muted)">2,431</div>
        </Card>
        <Card>
          <div className="text-sm text-(--muted)">Aylık Aktif Öğrenci</div>
          <div className="text-3xl font-semibold mt-2 text-(--muted)">9,804</div>
        </Card>
        <Card>
          <div className="text-sm text-(--muted)">Bugün Toplam Ders Oturumu</div>
          <div className="text-3xl font-semibold mt-2 text-(--muted)">37</div>
        </Card>
      </section>

      {/* Katılım & Performans */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Haftalık Öğrenci Katılım Trendi */}
        <LineMulti data={weeklyLogins} /* title="Haftalık Öğrenci Katılım Trendi" */ />

        {/* Sınıf Bazlı Sınav Performansı (Aylık) */}
        <BarStacked data={monthlyBar} /* title="Sınıf Bazlı Sınav Performansı (Aylık)" */ />
      </section>

      {/* Durum özeti */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Öğrenci Erişim Cihazları */}
        <DonutChart
          data={deviceDonut}
          title="Öğrenci Erişim Cihazları"
        />

        {/* Akademik Güç Haritası */}
        <RadarScore
          data={scoreRadar}
          /* label="Ders Bazlı Ortalama Başarı (%)" */
        />

        {/* Ödev Tamamlama Oranı */}
        <RadialGauge
          value={completionGauge}
          label="Ödev Tamamlama Oranı"
        />
      </section>

      {/* Günlük Çözülen Soru Adedi */}
      <section className="grid grid-cols-1 gap-4">
        <AreaSmooth
          data={areaSeries}
          /* title="Günlük Çözülen Soru Adedi" */
        />
      </section>
    </main>
  );
}




  

  // bir sonuç seçildiğinde ne olacak?
//   function handleSelect(item: SearchResultItem) {
   // dropdown kapat
//     setOpen(false);

    // ilgili sayfaya git
//     if (item.type === "Öğrenci") {
//       router.push(`/dashboard/students/${item.id}`);
//       return;
//     }
//     if (item.type === "Öğretmen") {
//       router.push(`/dashboard/teachers/${item.id}`);
//       return;
//     }
//     if (item.type === "Sınıf") {
//       router.push(`/dashboard/classes/${item.id}`);
//       return;
//     }
//     if (item.type === "Sınav") {
//       router.push(`/dashboard/exams/${item.id}`);
//       return;
//     }

  // bilmediğimiz tip gelirse şimdilik logla
//     console.log("Tanınmayan tip:", item);
//   }

