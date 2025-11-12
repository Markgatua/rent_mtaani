import FacebookButton from "./FacebookIcon";
import InstagramButton from "./InstagramIcon";
import TwitterButton from "./TwitterIcon";
import YouTubeButton from "./YouTubeIcon";

export default function SocialSidebar() {
  return (
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4">
      <FacebookButton href="#" />
      <InstagramButton href="#" />
      <TwitterButton href="#" />
      <YouTubeButton href="#" />
    </div>
  );
}
