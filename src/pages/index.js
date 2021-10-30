import * as React from "react";
import { StaticImage } from "gatsby-plugin-image";

// markup
const IndexPage = () => {
  return (
    <main className="font ">
      <div className="flex flex-row h-auto w-full">
        <div className=" w-2/4 ml-40 mt-14 ">
          کلینیک دندان پزشکی دکتر آیدا عسکریان
        </div>
        <div className="flex flex-row  w-2/4 space-x-20 text-lg mr-40 mt-14 justify-end">
          <div>تماس با ما</div>
          <div>خدمات</div>
          <div>خانه</div>
        </div>
      </div>
      <div className="flex flex-row  h-auto w-full">
        <div className="ml-24 mt-10">
          <StaticImage
            width="850"
            height="550"
            src="../images/doctor.png"
            alt="A dinosaur"
            // layout="constrained"
          />
        </div>
        <div className=" flex absolute w-full h-auto justify-end">
          <div className="flex flex-col w-1/2 mt-52 mr-52 text-right ">
            <div className="text-2xl font-bold">کلینیکپوست و مو</div>
            <div className="mt-24 text-base ">
              {" "}
              متخصص پوست مو و زیبایی متخصص پوست مو و زیبایی متخصص پوست مو و
              زیبایی متخصص پوست مو و زیبایی متخصص پوست مو و زیبایی متخصص پوست مو
              و زیبایی متخصص پوست مو و زیبایی متخصص پوست مو و زیبایی متخصص پوست
              مو و زیبایی متخصص پوست مو و زیبایی{" "}
            </div>
            <div className="flex justify-end mt-14 ">
              <button className=" flex text-base bg-blue-700 text-white w-20 h-8 rounded-xl justify-center text-center">
                <div>بیشتر</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default IndexPage;
