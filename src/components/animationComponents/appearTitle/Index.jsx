import { Children, cloneElement, forwardRef, isValidElement, useRef } from 'react';

import clsx from 'clsx';
import styles from '@src/components/animationComponents/appearTitle/appearTitle.module.scss';
import useIntersected from '@src/hooks/useIntersected';

const AppearTitle = forwardRef(({ children, index = -1, optionIndex = -1, isFooter = false }, ref) => {
  const containerRef = useRef();
  const intersected = useIntersected(containerRef);

  const items = Children.toArray(children).map((child, i) => {
    const cssIndex = isFooter ? i : i + 1;
    const content = isValidElement(child)
      ? cloneElement(child, {
          style: {
            ...(child.props.style || {}),
            '--i': cssIndex,
          },
        })
      : child;

    if (isFooter) {
      return content;
    }

    return <div key={isValidElement(child) && child.key != null ? child.key : `appear-${i}`}>{content}</div>;
  });

  return (
    <div
      ref={(node) => {
        containerRef.current = node;
        if (ref && index !== -1 && optionIndex !== -1) {
          ref.current[index][optionIndex] = node;
        }
      }}
      className={clsx(
        !isFooter && styles.title,
        isFooter && styles.titleFooter,
        intersected && !isFooter && styles.visible,
        !intersected && !isFooter && styles.notVisible,
        intersected && isFooter && styles.visibleFooter,
        !intersected && isFooter && styles.notVisibleFooter,
      )}
    >
      {items}
    </div>
  );
});

export default AppearTitle;
