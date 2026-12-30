import { createFileRoute } from '@tanstack/react-router';
import { head } from '@/data/cricket';
import { Page } from '@/components/store';
import { StoryCards } from '@/components/editorial';
export const Route=createFileRoute('/stories/')({component:()=> <Page><section className="page-section"><div className="page-heading"><span className="eyebrow">THE PEOPLE. THE PASSION. THE GAME.</span><h1>STORIES FROM<br/><em>THE CREASE.</em></h1><p>Beyond the boundary. Inside the game.</p></div><StoryCards/></section></Page>,head:()=>head('Stories from the crease','Cricket culture, player stories and the craft behind the game.')});
