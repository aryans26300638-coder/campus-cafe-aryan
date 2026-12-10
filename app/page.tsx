// TODO Task 2: replace the <img> below with next/image (width 1200, height 600, priority).
// TODO Task 4: replace the CalorieTable import with a next/dynamic import that shows
// "Loading calorie table..." while it loads.
import MenuList from "./MenuList";
import CalorieTable from "./CalorieTable";
import { menuItems } from "./menu-data";
export default function HomePage() {
  return (
    <main>
      <img src="next/images/hero.jpg" alt="A table set for a campus lunch" style={{ width: '100%', height: 'auto' }} />
      <h1>Campus Cafe Menu</h1>
      <MenuList items={menuItems} loading={false} />
      <CalorieTable  /> 
    </main>
  );
}
