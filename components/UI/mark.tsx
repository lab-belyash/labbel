/** This component is needed for all sorts of other components
of the user interface */

// Get the name of the item in the props and className, mostly for position of mark
interface IProps {
  name: string | number;
  className?: string;
}

function Mark(props: IProps) {
  return (
    <mark
      className={`${
        props.className !== undefined && props.className
      } mx-1 select-none whitespace-nowrap rounded-md bg-first px-1.25 py-0.75 text-2xs font-semibold leading-relaxed text-text-light`}
    >
      {props.name}
    </mark>
  );
}

export default Mark;
