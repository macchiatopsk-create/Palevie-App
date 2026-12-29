import PhotoDiagnosis from "@/components/PhotoDiagnosis";
import {pageMetadata} from "@/lib/pageMetadata";
import { photoSuggestionEnabled } from "@/lib/server/photoSuggestionEnabled";
export const metadata=pageMetadata({title:"Optional photo palette suggestion — Palevie",description:"Explore an optional photo-inspired reference palette, or use the free quiz and on-device guided draping.",path:"/diagnose"});
export default function DiagnosePage(){
  const enabled=photoSuggestionEnabled();
  return <div className="app-wrap narrow h2-wrap"><h1 className="route-heading">Optional photo palette suggestion</h1><PhotoDiagnosis enabled={enabled}/></div>;
}
