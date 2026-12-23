import { useEffect, useRef, useState } from "react";
import "./GooeyNav.css";

const GooeyNav = ({
  items,
  activeIndex: currentActiveIndex = 0,
  onItemClick,
  animationTime = 600,
  particleCount = 15,
  particleDistances = [90, 10],
  particleR = 100,
  timeVariance = 300,
  colors = [1, 2, 3, 4, 1, 2, 3, 4],
}) => {
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const filterRef = useRef(null);
  const textRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(currentActiveIndex);

  useEffect(() => {
    setActiveIndex(currentActiveIndex);
  }, [currentActiveIndex]);

  const noise = (n = 1) => n / 2 - Math.random() * n;

  const getXY = (distance, pointIndex, totalPoints) => {
    const angle =
      ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);

    return [distance * Math.cos(angle), distance * Math.sin(angle)];
  };

  const createParticle = (i, time, distances, radius) => {
    const rotate = noise(radius / 10);

    return {
      start: getXY(distances[0], particleCount - i, particleCount),
      end: getXY(distances[1] + noise(7), particleCount - i, particleCount),
      time,
      scale: 1 + noise(0.2),
      color: colors[Math.floor(Math.random() * colors.length)],
      rotate:
        rotate > 0 ? (rotate + radius / 20) * 10 : (rotate - radius / 20) * 10,
    };
  };

  const makeParticles = (element) => {
    const bubbleTime = animationTime * 2 + timeVariance;

    element.style.setProperty("--time", `${bubbleTime}ms`);

    for (let i = 0; i < particleCount; i++) {
      const time = animationTime * 2 + noise(timeVariance * 2);
      const particleData = createParticle(
        i,
        time,
        particleDistances,
        particleR,
      );

      element.classList.remove("active");

      setTimeout(() => {
        if (!element.isConnected) return;

        const particle = document.createElement("span");
        const point = document.createElement("span");

        particle.classList.add("particle");
        particle.style.setProperty("--start-x", `${particleData.start[0]}px`);
        particle.style.setProperty("--start-y", `${particleData.start[1]}px`);
        particle.style.setProperty("--end-x", `${particleData.end[0]}px`);
        particle.style.setProperty("--end-y", `${particleData.end[1]}px`);
        particle.style.setProperty("--time", `${particleData.time}ms`);
        particle.style.setProperty("--scale", particleData.scale);
        particle.style.setProperty(
          "--color",
          `var(--color-${particleData.color}, #008C78)`,
        );
        particle.style.setProperty("--rotate", `${particleData.rotate}deg`);

        point.classList.add("point");
        particle.appendChild(point);
        element.appendChild(particle);

        requestAnimationFrame(() => {
          element.classList.add("active");
        });

        setTimeout(() => {
          particle.remove();
        }, time);
      }, 30);
    }
  };

  const updateEffectPosition = (element) => {
    if (!containerRef.current || !filterRef.current || !textRef.current) {
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const itemRect = element.getBoundingClientRect();

    const styles = {
      left: `${itemRect.left - containerRect.left}px`,
      top: `${itemRect.top - containerRect.top}px`,
      width: `${itemRect.width}px`,
      height: `${itemRect.height}px`,
    };

    Object.assign(filterRef.current.style, styles);
    Object.assign(textRef.current.style, styles);

    textRef.current.innerText = element.innerText;
  };

  const handleClick = (event, index) => {
    event.preventDefault();

    const itemElement = event.currentTarget.closest("li");

    if (!itemElement || activeIndex === index) return;

    setActiveIndex(index);
    updateEffectPosition(itemElement);

    if (filterRef.current) {
      filterRef.current.querySelectorAll(".particle").forEach((particle) => {
        particle.remove();
      });
    }

    if (textRef.current) {
      textRef.current.classList.remove("active");
      void textRef.current.offsetWidth;
      textRef.current.classList.add("active");
    }

    if (filterRef.current) {
      makeParticles(filterRef.current);
    }

    onItemClick?.(items[index], index);
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Enter" || event.key === " ") {
      handleClick(event, index);
    }
  };

  useEffect(() => {
    if (!navRef.current || !containerRef.current) return;

    const updatePosition = () => {
      const activeItem = navRef.current?.querySelectorAll("li")[activeIndex];

      if (activeItem) {
        updateEffectPosition(activeItem);
        textRef.current?.classList.add("active");
      }
    };

    updatePosition();

    const observer = new ResizeObserver(updatePosition);
    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [activeIndex]);

  return (
    <div className="gooey-nav-container" ref={containerRef}>
      <nav aria-label="منوی اصلی">
        <ul ref={navRef}>
          {items.map((item, index) => (
            <li
              key={item.href}
              className={activeIndex === index ? "active" : ""}
            >
              <a
                href={item.href}
                aria-current={activeIndex === index ? "page" : undefined}
                onClick={(event) => handleClick(event, index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <span className="effect filter" ref={filterRef} />
      <span className="effect text" ref={textRef} />
    </div>
  );
};

export default GooeyNav;
