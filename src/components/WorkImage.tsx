import { useState } from "react";
import { useRive, Layout, Fit, Alignment } from "@rive-app/react-canvas";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
  rive?: string;
}

const RivePreview = ({ src }: { src: string }) => {
  const { RiveComponent } = useRive({
    src,
    autoplay: true,
    stateMachines: "State Machine 1",
    layout: new Layout({
      fit: Fit.Cover,
      alignment: Alignment.Center,
    }),
  });

  return <RiveComponent className="work-rive" />;
};

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [video, setVideo] = useState("");

  const handleMouseEnter = async () => {
    if (props.video) {
      setIsVideo(true);
      const response = await fetch(`src/assets/${props.video}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setVideo(blobUrl);
    }
  };

  return (
    <div className="work-image">
      <a
        className="work-image-in"
        href={props.link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVideo(false)}
        target="_blank"
        data-cursor={"disable"}
      >
        {props.rive ? (
          <RivePreview src={props.rive} />
        ) : (
          <img src={props.image} alt={props.alt} />
        )}
        {isVideo && <video src={video} autoPlay muted playsInline loop></video>}
      </a>
    </div>
  );
};

export default WorkImage;
