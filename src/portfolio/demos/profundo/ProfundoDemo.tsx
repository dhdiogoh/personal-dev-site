import { Hotspot, PulseDot, StepBar, useDemoSteps, type DemoStep } from '../engine'
import { Laptop, Phone } from '../Devices'
import s from '../Demo.module.css'

const SITE = 'https://profundo-lp.vercel.app'

const steps: DemoStep[] = [
  {
    title: 'No notebook',
    caption: 'Este é o site real, rodando aqui dentro. Role a página na tela do notebook para fazer o mergulho.',
  },
  {
    title: 'No celular',
    caption: 'A mesma experiência no celular, com layout próprio para tela pequena. Role dentro do aparelho.',
  },
  {
    title: 'Ao vivo',
    caption: 'Para ver em tela cheia, com som e vídeo no tamanho original, abra o site ao vivo.',
  },
]

function Site({ label }: { label: string }) {
  return <iframe className={s.frame} src={SITE} title={label} loading="lazy" />
}

export default function ProfundoDemo() {
  const ctl = useDemoSteps(steps)
  const { index, goTo } = ctl
  const mobile = index >= 1

  return (
    <>
      <div className={s.stage}>
        <div className={s.toggle} role="group" aria-label="Dispositivo">
          <Hotspot active={false} onClick={() => goTo(0)} className={!mobile ? s.toggleOn : ''}>Notebook</Hotspot>
          <Hotspot active={index === 0} onClick={() => goTo(1)} className={mobile ? s.toggleOn : ''}>Celular</Hotspot>
        </div>
        <div className={s.devices}>
          {mobile
            ? <Phone><Site label="Site do Profundo no celular" /></Phone>
            : <Laptop><Site label="Site do Profundo no notebook" /></Laptop>}
        </div>
      </div>
      <StepBar
        ctl={ctl}
        extra={
          <a
            className={`${s.ctl} ${s.ctlLive} cond`}
            href={SITE}
            target="_blank"
            rel="noopener"
            onClick={() => index === 1 && goTo(2)}
          >
            Abrir ao vivo <span aria-hidden="true">↗</span>
            {index === 1 && <PulseDot />}
          </a>
        }
      />
    </>
  )
}
