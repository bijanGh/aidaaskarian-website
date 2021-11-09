const servises = [
  {
    title: "میکرونیدلینک",
    image: "",
    text: "",
  },
];

const Servises = () => {
  return (
    <div className="flex flex-col w-full h-auto mt-6 md:mt-20 ">
      <div className="flex flex-col md:flex-row w-full h-auto  items-center justify-center">
        <div className="flex flex-col md:w-1/2  text-right justify-center items-end ml-6 md:ml-28 ">
          <div className="flex font-bold  text-base md:text-2xl mr-10">
            {servises.title}
          </div>
          <div className="flex h-auto md:h-72 justify-center items-center mr-6 mt-6 mb-6 md:m-0 ">
            یکی دیگر از روش های جوانسازی پوست میکرونیدلینک است. در این روش نیز
            سوزن هایی با ظرافت وارد لایه های پوستی شده و سلول های کلاژن ساز را
            برای ساخت پوست جدید تحریک می کند. این روش مقداری تهاجمی است و برای
            رفع مشکلات عمیق پوستی پیشنهاد می شود. میکرونیدلینگ را یکی از موثر
            ترین روش ها برای از بین بردن جای جوش، اسکار و لک های پوستی می دانند.
          </div>
        </div>
        <div className="flex w-4/5 md:w-1/2 h-auto items-center justify-center">
          <StaticImage
            className=" rounded-full"
            width="400"
            height="400"
            src="../images/face2.png"
            alt="A dinosaur"
            // layout="constrained"
          />
        </div>
      </div>
    </div>
  );
};

export default Servises;
