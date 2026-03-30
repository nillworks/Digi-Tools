import SimpleCards from './SimpleCards';

const SimpleTransparentPricing = () => {
  return (
    <section className="containers py-10 md:py-20 space-y-10">
      {/* Title Subtitle */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-4xl lg:text-4xl text-hadingColor font-extrabold">
          Simple, Transparent Pricing
        </h2>
        <p>
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>
      </div>

      {/* Card Start trial */}
      <div className="grid items-center justify-center grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SimpleCards />
      </div>
    </section>
  );
};

export default SimpleTransparentPricing;
