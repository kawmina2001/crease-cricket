import { createFileRoute, Link } from '@tanstack/react-router';
import { stories, head } from '@/data/cricket';
import { Page, Arrow } from '@/components/store';
import community from '@/assets/community.png';
export const Route=createFileRoute('/stories/$id')({component:Story,head:()=>head('Cricket story','Read the stories behind our cricket community.')});
function Story(){const {id}=Route.useParams();const s=stories.find(s=>s.id===id);return <Page><article className="page-section article-page"><span className="eyebrow">{s?.label??'STORY'} / THE CREASE JOURNAL</span><h1>{s?.name??'Story not found.'}</h1><img src={community} alt="Local cricket community" width={1472} height={1104} fetchPriority="high"/><p className="article-intro">{s?.description}</p><p>{s?.body}</p><p className="demo-note">Sample editorial content for the client demonstration.</p><Link className="text-button" to="/stories">MORE FROM THE JOURNAL <Arrow/></Link></article></Page>;}
