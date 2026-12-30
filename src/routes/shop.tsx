import { createFileRoute, Link, Outlet } from '@tanstack/react-router';
import { z } from 'zod';
import { head } from '@/data/cricket';
export const Route=createFileRoute('/shop')({validateSearch:z.object({q:z.string().optional(),category:z.string().optional(),sort:z.string().optional(),max:z.number().optional(),stock:z.boolean().optional()}),component:()=> <Outlet/>,head:()=>head('Shop cricket equipment','Find premium cricket bats, protective gear and complete kits.')});
