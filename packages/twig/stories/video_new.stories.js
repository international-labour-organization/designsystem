import VideoNew from "../src/components/video_new/video_new.twig";
import VideoNewPatterns from "../src/components/video_new/video_new.component.yml";
import { Maestro } from "@ilo-org/maestro";

const story = Maestro.create(VideoNew, VideoNewPatterns);

story.meta.parameters.githubLink = {
  url: "/video_new/video_new.twig",
};

const Meta = {
  title: "Components/Media/VideoNew",
  tags: ["autodocs"],
  ...story.meta,
};

const [Default, Captioned, HLS, YouTube] = story.stories;

export default Meta;
export { Default, Captioned, HLS, YouTube };
