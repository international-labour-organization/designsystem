import { Meta, StoryObj } from "@storybook/react-vite";
import Video from "../../components/Video/Video";
import * as videoArgs from "../../components/Video/Video.args";

const meta: Meta<typeof Video> = {
  title: "Components/Media/Video",
  component: Video,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["file", "hls", "youtube"],
    },
    theme: {
      control: "select",
      options: ["light", "dark"],
    },
    lang: {
      control: "text",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Video>;

export const VideoFileMedia: Story = {
  name: "Media file",
  args: videoArgs.videofile,
};

export const VideoFileWithCaptions: Story = {
  name: "Media with captions",
  args: videoArgs.videofileWithCaptions,
};

export const HLS: Story = {
  name: "HLS",
  args: videoArgs.hls,
};

export const YouTube: Story = {
  name: "YouTube",
  args: videoArgs.youtube,
};
