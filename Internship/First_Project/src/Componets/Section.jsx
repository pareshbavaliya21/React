import BoxGrid from "./BoxGrid";
import style from "./Section.module.css";
const Section = () => {
  const items = [
    { image: "https://via.placeholder.com/100", name: "Item 1" },
    { image: "https://via.placeholder.com/100", name: "Item 2" },
    { image: "https://via.placeholder.com/100", name: "Item 3" },
    { image: "https://via.placeholder.com/100", name: "Item 4" },
    { image: "https://via.placeholder.com/100", name: "Item 5" },
    { image: "https://via.placeholder.com/100", name: "Item 6" },
  ];
  return (
    <>
      <div className={style.container}>
        <div className={style.container1}></div>
        <div className={style.container2}>
          <BoxGrid items={items}></BoxGrid>
        </div>
      </div>
    </>
  );
};
export default Section;
