export function TimelineText({
  className,
  TimelineDates,
}: {
  className: string;
  TimelineDates: string[];
}) {
  if (TimelineDates.length != 6) return;
  return (
    <svg
      width="1920px"
      //   height="2333"
      viewBox="0 0 1920 2333"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      className={className}
    >
      <text
        fill="#FABC07"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={20}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="81" y="1249.63">
          {TimelineDates[0]}
        </tspan>
      </text>
      <text
        fill="white"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={32}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="29.0938" y="1289.82">
          Registration
        </tspan>
        <tspan x="78.0156" y="1322.82">
          Starts
        </tspan>
      </text>
      <text
        fill="#5086F7"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={20}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="479" y="740.627">
          {TimelineDates[1]}
        </tspan>
      </text>
      <text
        fill="white"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={32}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="427.094" y="780.82">
          Registration
        </tspan>
        <tspan x="485.906" y="813.82">
          Ends
        </tspan>
      </text>
      <text
        fill="#FF0000"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={20}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="716" y="1531.7">
          {TimelineDates[2]}
        </tspan>
      </text>
      <text
        fill="white"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={32}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="616.969" y="1571.82">
          Announcement of
        </tspan>
        <tspan x="616.203" y="1604.82">
          Shortlisted Teams
        </tspan>
      </text>
      <text
        fill="#FABC07"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={20}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="1113" y="1034.63">
          {TimelineDates[3]}
        </tspan>
      </text>
      <text
        fill="white"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={32}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="1064.81" y="1074.82">
          Team RSVP
        </tspan>
      </text>
      <text
        fill="#84FFC4"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={20}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="1329" y="1836.7">
          {TimelineDates[4]}
        </tspan>
      </text>
      <text
        fill="white"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={32}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="1292.03" y="1876.82">
          Hackathon
        </tspan>
        <tspan x="1332.02" y="1909.82">
          Starts
        </tspan>
      </text>
      <text
        fill="#0165F9"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={20}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="1732" y="1328.63">
          {TimelineDates[5]}
        </tspan>
      </text>
      <text
        fill="white"
        xmlSpace="preserve"
        style={{ whiteSpace: "pre" }}
        fontFamily="Hubot Sans"
        fontSize={32}
        fontWeight="bold"
        letterSpacing="0em"
      >
        <tspan x="1689.03" y="1368.82">
          Hackathon
        </tspan>
        <tspan x="1738.91" y="1401.82">
          Ends
        </tspan>
      </text>
    </svg>
  );
}
