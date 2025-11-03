import React from 'react'
import {Link} from 'react-router-dom'
export default function Contactus() {
    return (
        <>
            <>
                <header className=" text-[#323334] text-center py-6 px-6">
                    <h1 className="text-xl sm:text-2xl font-bold">📞 Contact Us</h1>
                    <p className="text-sm mt-1">
                        We’d love to hear from you! Reach out anytime.
                    </p>
                </header>
                {/* Main Section */}
                <main className="px-4 sm:px-6 lg:px-20 py-12 space-y-10 max-w-6xl mx-auto">
                    {/* Contact Information */}
                    <section className="bg-white p-6 rounded-lg shadow grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <h2 className="!text-2xl !font-semibold !text-blue-800">
                                Get In Touch
                            </h2>
                            <p className=''>
                                Feel free to visit us, email, or call. We’re available Monday to
                                Saturday, 9 AM to 6 PM.
                            </p>
                            <ul className="space-y-2">
                                <li>
                                    <strong>📍 Address:</strong> 121 King Street, Melbourne, 3000
                                </li>
                                <li>
                                    <strong>📧 Email:</strong>{" "}
                                    <Link
                                        href="mailto:contact@urbanooutfitters.com"
                                        className="!text-blue-600 underline"
                                    >
                                        contact@urbanooutfitters.com
                                    </Link>
                                </li>
                                <li>
                                    <strong>📞 Call:</strong>{" "}
                                    <Link href="tel:+6324589451" className="!text-blue-600 underline">
                                        +6 324 589 451
                                    </Link>
                                </li>
                            </ul>
                            <p className="!text-sm !text-gray-600">
                                For bulk orders or partnership queries, please use the contact form.
                            </p>
                        </div>
                        {/* Contact Form */}
                        <div>
                            <form className="space-y-4">
                                <div>
                                    <label className="block font-medium">Your Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full p-2 border rounded mt-1"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        className="w-full p-2 border rounded mt-1"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium">Message</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Type your message..."
                                        className="w-full p-2 border rounded mt-1"
                                        defaultValue={""}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="!bg-blue-700 text-white !px-4 !py-2 rounded hover:bg-blue-600 transition duration-200"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </section>
                    <section className="bg-white p-6 rounded-lg shadow">
                        <h2 className="!text-xl !font-semibold mb-4 !text-blue-800">
                            📍 Our Location
                        </h2>
                        <div className="aspect-w-16 aspect-h-9 w-full">
                            <iframe
                                title='Company location'
                                className="w-full h-64 sm:h-96 border rounded"
                                src="https://www.google.com/maps?q=121+King+Street,+Melbourne,+Australia&output=embed"
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </section>
                </main>
            </>

        </>
    )
}
