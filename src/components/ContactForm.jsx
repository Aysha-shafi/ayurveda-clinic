import React from "react";

export default function ContactForm() {
  return (
    <form className="bg-white p-6 rounded-xl shadow-md space-y-4 max-w-md">
      <div>
        <label className="text-sm font-medium">Full name</label>
        <input className="mt-1 block w-full border border-gray-200 rounded-md px-3 py-2" placeholder="Your name" />
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <input className="mt-1 block w-full border border-gray-200 rounded-md px-3 py-2" placeholder="you@example.com" />
      </div>
      <div>
        <label className="text-sm font-medium">Message</label>
        <textarea className="mt-1 block w-full border border-gray-200 rounded-md px-3 py-2" rows="4" placeholder="How can we help?"></textarea>
      </div>
      <div>
        <button type="submit" className="bg-primary px-4 py-2 rounded-md text-white font-medium">Send Message</button>
      </div>
    </form>
  );
}
