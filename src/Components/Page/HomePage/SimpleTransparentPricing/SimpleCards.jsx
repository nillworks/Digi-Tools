const SimpleCards = ({ CardData }) => {
  return (
    <div className="card  bg-[#F9FAFC] shadow-sm border border-[#ddd] 2xl:w-92">
      <div className="card-body relative">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="badge badge-xs badge-warning">Most Popular</span>
        </div>
        <div className="flex flex-col justify-between">
          <h2 className="text-2xl font-bold">{CardData?.title}</h2>
          <p>{CardData?.subtitle}</p>
        </div>

        <div>
          <span className="text-2xl font-semibold">
            ${CardData?.price}{' '}
            <span className="text-gray-400 text-xl">/{CardData?.billing}</span>
          </span>
        </div>

        <ul className="mt-6 flex flex-col gap-2 text-xs">
          {CardData.features.map((item, i) => (
            <li key={i}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-success"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <button className="btn primaryGradient text-white rounded-full btn-block">
            {CardData?.buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SimpleCards;
