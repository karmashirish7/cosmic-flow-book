import { WhatIsAstrology, History, Science, PlanetsAndUs, DeshKaalPatra } from './TopicsIntro'
import { BhagyaVsKarma, TypesOfKarma, BhagyaIsPastKarma, CreateYourBhagya, AstrologerEthics, ConsultingWisely } from './TopicsKarma'

// Chapter 1: Astrology and Karma. Each topic lives in TopicsIntro.tsx or TopicsKarma.tsx;
// its visuals are in ./visuals. Reorder topics here.
export default function AstrologyAndKarma() {
  return (
    <>
      <WhatIsAstrology />
      <History />
      <Science />
      <PlanetsAndUs />
      <DeshKaalPatra />
      <BhagyaVsKarma />
      <TypesOfKarma />
      <BhagyaIsPastKarma />
      <CreateYourBhagya />
      <AstrologerEthics />
      <ConsultingWisely />
    </>
  )
}
