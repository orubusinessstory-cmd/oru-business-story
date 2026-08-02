import { Mail, Phone, MapPin } from "lucide-react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function Contact() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            We'd love to hear from you. Get in touch with us anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">

            <div className="flex items-center gap-4">
              <Mail className="text-blue-600" size={26} />
              <div>
                <h3 className="font-bold">Email</h3>
                <p>orubusinessstory@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-blue-600" size={26} />
              <div>
                <h3 className="font-bold">Phone</h3>
                <p>+91 9526909456</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-blue-600" size={26} />
              <div>
                <h3 className="font-bold">Location</h3>
                <p>Kerala, India</p>
              </div>
            </div>

          </div>

          <form className="bg-white rounded-2xl shadow-lg p-8 space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-xl p-4"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border rounded-xl p-4"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full border rounded-xl p-4"
            />

            <textarea
              rows={6}
              placeholder="Your Message"
              className="w-full border rounded-xl p-4"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </main>

      <Footer />
    </>
  );
}

export default Contact;