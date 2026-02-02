import { Truncate } from "@re-dev/react-truncate";

type Props = {
  text: string;
};

export const MyComponent: React.FC<Props> = ({ text }) => {
  return (
    <Truncate
      lines={3}
    //   ellipsis={
    //     <span>
    //       … <a href="/link/to/article">Read more</a>
    //     </span>
    //   }
    >
      {text}
    </Truncate>
  );
};