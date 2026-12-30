import { createFileRoute, Link } from '@tanstack/react-router';
import { head } from '@/data/cricket';
import { Page, Arrow } from '@/components/store';
import { TournamentCards } from '@/components/editorial';
export const Route=createFileRoute('/tournaments/')({component:Tournaments,head:()=>head('Cricket tournaments','Find your next challenge. Explore sample Sri Lankan cricket tournaments.')});
function Tournaments(){return <Page><section className="page-section"><div className="page-heading"><span className="eyebrow">YOUR TEAM. YOUR STAGE.</span><h1>MORE THAN<br/><em>JUST A GAME.</em></h1><p>Get your team together. Take your place. Make your mark.</p></div><TournamentCards/><div className="section-title"><h2>FOLLOW EVERY <em>OVER.</em></h2><Link className="button dark-button" to="/schedule">MATCHES & STANDINGS <Arrow/></Link></div><p className="demo-note">All events, dates, teams and results are sample demonstration data.</p></section></Page>;}
