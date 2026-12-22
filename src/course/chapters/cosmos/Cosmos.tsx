import { Topic, Prose, KeyIdea, Figure, Scrolly } from '@/course/kit'
import { SpaceScene, DayNight } from './visuals'

// Chapter 2 — Cosmos (Space and Time).
// The text below is placeholder. The two visuals show how the pieces work:
// <Scrolly> for a scroll-driven scene, <Figure> for something the reader plays with.
export default function Cosmos() {
  return (
    <>
      <Topic id="space" eyebrow="Part 1" title="Space">
        <Prose>
          <p>[Placeholder] Introductory text for this topic goes here.</p>
        </Prose>

        <Scrolly
          steps={[
            <p key="0">[Placeholder] Step one. As the reader scrolls, the picture changes. Here: the Earth.</p>,
            <p key="1">[Placeholder] Step two. The Moon appears and circles the Earth.</p>,
            <p key="2">[Placeholder] Step three. We zoom out to show the Earth and Moon circling the Sun.</p>,
          ]}
          visual={step => <SpaceScene step={step} />}
        />

        <KeyIdea>[Placeholder] A key point the reader should remember.</KeyIdea>
      </Topic>

      <Topic id="time" eyebrow="Part 2" title="Time">
        <Prose>
          <p>[Placeholder] Introductory text for this topic goes here.</p>
        </Prose>

        <Figure caption="Drag the slider or press play to turn the Earth. The red dot is one place on Earth.">
          <DayNight />
        </Figure>
      </Topic>
    </>
  )
}
