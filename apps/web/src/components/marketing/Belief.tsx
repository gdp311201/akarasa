import { Container, Eyebrow, Heading, Subheading } from '@akarasa/ui';
import { ScrollReveal } from '@akarasa/engine';

export function Belief() {
  return (
    <section className="py-20 sm:py-24 bg-akar-putih">
      <Container size="narrow" className="text-center">
        <ScrollReveal direction="fade">
          <Eyebrow>cerita kami</Eyebrow>
          <Heading className="text-balance">
            akar yang kuat menumbuhkan rasa yang tulus
          </Heading>
          <Subheading className="mt-6">
            Pernikahan adalah akar dari sebuah keluarga. Undangan adalah rasa pertama yang kita
            bagikan kepada orang terkasih. Kami percaya, keduanya harus dirawat dengan hati — bukan
            template generik yang dipaksa rapi.
          </Subheading>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={200}>
          <div className="mt-12 grid sm:grid-cols-3 gap-6 text-left">
            <BeliefCard
              title="Berakar di Indonesia"
              body="Dukungan penuh untuk akad nikah Islam, holy matrimony Kristen, dan tea pai Tionghoa. Bahasa Indonesia sebagai default, bukan terjemahan dari English."
              icon="🌱"
            />
            <BeliefCard
              title="Memberi rasa personal"
              body="Setiap tamu disapa dengan namanya. Setiap ucapan terbaca real-time. Setiap detail — dari ayat pembuka hingga dresscode — dipilih pasangan, bukan template."
              icon="💌"
            />
            <BeliefCard
              title="Tumbuh bersama kamu"
              body="3 tier fleksibel, dari Essential (Rp 295rb) hingga Royal (Rp 700rb) dengan QR check-in dan custom domain. Bayar sekali, tidak ada langganan."
              icon="🌿"
            />
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}

function BeliefCard({ title, body, icon }: { title: string; body: string; icon: string }) {
  return (
    <div className="rounded-2xl bg-akar-krem/40 p-6">
      <div className="text-3xl mb-4" aria-hidden="true">{icon}</div>
      <h3 className="font-display text-xl text-akar-gelap mb-2">{title}</h3>
      <p className="text-sm text-netral-700 leading-relaxed">{body}</p>
    </div>
  );
}
