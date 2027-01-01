import { Switch, Route } from "wouter";
import { Analytics } from "@vercel/analytics/react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Home from "@/pages/Home";
import Welcome from "@/pages/Welcome";
import StartingPoint from "@/pages/StartingPoint";
import BasicCheatsheets from "@/pages/BasicCheatsheets";
import AboutUs from "@/pages/AboutUs";
import VonguulFuture from "@/pages/VonguulFuture";
import Catalog from "@/pages/Catalog";
import History from "@/pages/History";
import Health from "@/pages/Health";
import Music from "@/pages/Music";
import Resources from "@/pages/Resources";
import ArticleDetail from "@/pages/ArticleDetail";
import Education from "@/pages/Education";
import Privacy from "@/pages/privacy";
import AlignmentZone from "@/pages/AlignmentZone";
import IPhone from "@/pages/IPhone";
import GatesIndex from "@/pages/GatesIndex";
import GatePage from "@/pages/GatePage";
import ChannelPage from "@/pages/ChannelPage";
import ChannelsIndex from "@/pages/ChannelsIndex";
import Zone from "@/pages/Zone";
import Support from "@/pages/Support";
import Transmissions from "@/pages/Transmissions";
import Guide from "@/pages/Guide";
import IdeaPage, { IdeasIndex } from "@/pages/Ideas";
import TakePart from "@/pages/TakePart";
import OneRule from "@/pages/OneRule";
import LiveQaBanner from "@/components/LiveQaBanner";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      {/* /join = the home page opened at the newsletter signup. The Alignment Zone app links here,
          so app visits show up as their own page in Vercel Analytics (the app sends no referrer). */}
      <Route path="/join" component={Home} />
      {/* Buttondown sends new subscribers here after they confirm (stands in for a welcome email). */}
      <Route path="/welcome" component={Welcome} />
      {/* The free guide new subscribers get (linked from /welcome). */}
      <Route path="/starting-point" component={StartingPoint} />
      <Route path="/basic-cheatsheets" component={BasicCheatsheets} />
      <Route path="/about" component={AboutUs} />
      <Route path="/future" component={VonguulFuture} />
      <Route path="/catalog" component={Catalog} />
      <Route path="/history" component={History} />
      <Route path="/health" component={Health} />
      <Route path="/music" component={Music} />
      <Route path="/resources" component={Resources} />
      <Route path="/resources/:slug" component={ArticleDetail} />
      <Route path="/education" component={Education} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/app" component={AlignmentZone} />
      <Route path="/iphone" component={IPhone} />
      <Route path="/gates" component={GatesIndex} />
      <Route path="/gates/:n" component={GatePage} />
      <Route path="/channels" component={ChannelsIndex} />
      <Route path="/channels/:pair" component={ChannelPage} />
      <Route path="/zone" component={Zone} />
      <Route path="/support" component={Support} />
      <Route path="/transmissions" component={Transmissions} />
      <Route path="/transmissions/:slug" component={Transmissions} />
      <Route path="/guides/:slug" component={Guide} />
      {/* What anyone can do without becoming a member. */}
      <Route path="/take-part" component={TakePart} />
      <Route path="/one-rule" component={OneRule} />
      <Route path="/ideas" component={IdeasIndex} />
      <Route path="/ideas/:slug" component={IdeaPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Header />
        <LiveQaBanner />
        <Toaster />
        <Router />
        <Analytics />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
