import writingImages from '../../../../../public/assets/products/writing_2327400 1.png';

const Cards = () => {
  return (
    <div className="border border-[#ddd] w-full rounded-lg py-20 space-y-10">
      {/* title Subtitle */}
      <div className="text-left space-y-4 px-4">
        <h2 className="text-2xl font-extrabold">Your Cart</h2>
      </div>

      {/* item Card */}
      <div className="px-3 grid grid-cols-1 gap-2">
        {/* item 1 */}
        <div className="border border-[#dddd] bg-[#F9FAFC] py-4 px-3 rounded-lg">
          <div className="flex items-center justify-between">
            {/* Details And Image */}
            <div className="flex items-center gap-3">
              <div className="bg-white p-3 rounded-full border border-[#dddd]">
                <img src={writingImages} alt="image" />
              </div>

              <div>
                <h2>AI Writing Pro</h2>
                <p>
                  $ <span>29</span>
                </p>
              </div>
            </div>

            {/* Remove Button */}
            <div>
              <button className="text-error font-semibold cursor-pointer">
                {' '}
                Remove{' '}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
