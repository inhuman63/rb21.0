'use client';

export default function GoogleMap() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Find Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Visit our office in the heart of Dhaka. We're conveniently located in Dhanmondi, one of the most accessible areas in the city.
          </p>
        </div>
        
        <div className="rounded-xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9076085815294!2d90.37565931543094!3d23.746466696608865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755bf4a8d52e41d%3A0x7bcf266b6aed3e13!2sDhanmondi%2C%20Dhaka%2C%20Bangladesh!5e0!3m2!1sen!2s!4v1635123456789!5m2!1sen!2s"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Rabexon Office Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}