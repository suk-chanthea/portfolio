import { Fragment } from "react";
import { tickerItems } from "@/data";

export function Ticker() {
  return (
    <div className="ticker" aria-label="Technologies and values">
      <div className="ticker-track">
        {Array.from({ length: 2 }).map((_, index) => (
          <div className="ticker-set" key={index} aria-hidden={index === 1}>
            {tickerItems.map((item) => (
              <Fragment key={item}>
                <span>{item}</span>
                <i>✳</i>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
