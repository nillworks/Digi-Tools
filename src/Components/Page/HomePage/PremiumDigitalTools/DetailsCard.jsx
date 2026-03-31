import Cards from './Cards';
import NoCard from './NoCard';

const DetailsCard = ({ activeCardStoreData }) => {
  // Cart Page Data render
  const RenderCartPage = activeCardStoreData.map(item => (
    <Cards key={item.id} CardData={item} />
  ));

  return (
    <>
      {/* title Subtitle */}
      <div className="text-left space-y-4 w-full">
        <div className="border border-[#ddd] w-full rounded-lg py-20 space-y-10">
          {activeCardStoreData.length === 0 ? (
            <NoCard />
          ) : (
            <>
              <div className="text-center">
                <h2 className="text-2xl font-extrabold">Your Cart</h2>
              </div>

              {/* item Card */}
              <div className="px-3 grid grid-cols-1 gap-2">
                {RenderCartPage}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default DetailsCard;
