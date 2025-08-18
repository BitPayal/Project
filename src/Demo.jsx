import React from "react";
import {
  Star,Home,ArrowLeft,ArrowRight,Menu,Search,Settings,Plus,Minus,Check,X,Edit,Trash,Bell,Calendar,Clock,Folder,File,Download,MessageCircle,Mail,Phone,Video,User,Users,Palette,Type,Layers,Grid} from "lucide-react";
// Importing all components
import ActionSheet from "./Component/ActionSheet";
import Btn from "./Component/Btn";
import ButtonGroup from "./Component/ButtonGroup";
import { GiantButton, OutlineButton, IconButton } from "./Component/Buttons";
import Card from "./Component/Card";
import ContextMenu from "./Component/ContextMenu";
import Dropdown from "./Component/Dropdown";
import List from "./Component/List";
import PageControl from "./Component/PageControl";
import Pagination from "./Component/Pagination";
import Popup from "./Component/Popup";
import Section from "./Component/Section";
import Stepper from "./Component/Stepper";
import Color from "./Component/Color"; 
import Typo from "./Component/Typo"; 
import Shadow from "./Component/Shadow";
import Input from "./Component/Input";
import Badge from "./Component/Badge";
import Avatar from "./Component/Avatar";
import Loader from "./Component/Loader";
import Progress from "./Component/Progress";
import Tooltip from "./Component/Tooltip";
import Alert from "./Component/Alert";
import Icon from "./Component/Icon";
import Action from "./Component/Action";

export default function Demo() {
  
  return (
    <div className="p-8 space-y-12">
      {/* ActionSheet Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">ActionSheet</h2>
        <ActionSheet />
      </section> */}

      {/* Btn Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Button</h2>
        <Btn />
      </section> */}

      {/* ButtonGroup Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Button Group</h2>
        <ButtonGroup />
      </section> */}

      {/* Buttons Section */}
    <section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
      <h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">Buttons</h2>


      <div className="flex flex-col gap-4">
        {/* Row with Filled + Outline + Icon */}
        <div className="flex gap-4">
          <GiantButton>Filled</GiantButton>
          <OutlineButton>Outline</OutlineButton>
          <IconButton />
        </div>

        {/* Disabled row */}
        <div className="flex gap-4">
          <GiantButton disabled>Disabled</GiantButton>
          <OutlineButton disabled>Disabled</OutlineButton>
          <IconButton disabled />
        </div>
      </div>
    </section>

 {/* Color Section */}
     {/* Color Section */}
<section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
 <h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">Colors</h2>

  <Color />
</section>

{/* Typography Section */}
<section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
<h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">Typography</h2>

  <div className="flex flex-col gap-4">
    <Typo />
  </div>
</section>

<section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
<h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">Shadow</h2>

  <div className="flex flex-col gap-4">
    <Shadow/>
  </div>
</section> 

 <Input/>
 <Avatar/>
 <Loader/>
<Progress/>
<Tooltip/>
<section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
<h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">Alert</h2>

  <div className="flex flex-col gap-4">
    <div className="space-y-4 p-6">
      <Alert type="success" message="This is a filled success Alert." />
      <Alert type="info" message="This is a filled info Alert." />
      <Alert type="warning" message="This is a filled warning Alert." />
      <Alert type="error" message="This is a filled error Alert." />
      <Alert type="default" message="This is a default Alert." />
    </div>
  </div>
</section> 

 <section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
<h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">Icons</h2>

  <div className="flex flex-col gap-4">
    <Icon/>
  </div>
</section> 
<section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
<h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">Action</h2>

  <div className="flex flex-col gap-4">
    <Action/>
  </div>
</section> 
<section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
<h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">DropDown</h2>

  <div className="flex flex-col gap-4">
    <Dropdown/>
  </div>
</section> 
      {/* Card Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Card</h2>
        <Card />
      </section> */}

      {/* Context Menu Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Context Menu</h2>
        <ContextMenu />
      </section> */}

      {/* Dropdown Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Dropdown</h2>
        <Dropdown />
      </section> */}

      {/* List Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">List</h2>
        <List />
      </section> */}

      {/* Page Control Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Page Control</h2>
        <PageControl />
      </section> */}

      {/* Pagination Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Pagination</h2>
        <Pagination />
      </section> */}

      {/* Popup Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Popup</h2>
        <Popup />
      </section> */}

      {/* Section Component Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Section</h2>
        <Section />
      </section> */}

      {/* Stepper Section */}
      {/* <section>
        <h2 className="text-2xl font-bold mb-4">Stepper</h2>
        <Stepper />
      </section> */}
    </div>
  );
}
