"use client";
import Image from "next/image";
export default function Reception() {
  return (
    <div className="bg-[#FFEBDB] md:pt-30 pt-15 w-full bg-[url('/assets/countdown_bg.webp')] bg-cover bg-center">
        {/* <h2 className="eb-garamond text-2xl md:text-2xl lg:text-[30px] text-[#AF630E] text-center">
        With Regards,
      </h2>

      <h2 className="eb-garamond mt-2 text-[13px] md:text-xl lg:text-[20px] text-[#AF630E] text-center">
        Mrs. Shobha Tiwari & Family <br/>
Mrs. Utpala Mukherjee & Family
      </h2> */}

      <h2 className="eb-garamond text-xl md:text-2xl lg:text-[20px] uppercase text-[#AF630E] text-center mt-4">
        VENUE
      </h2>

      <h2 className="eb-garamond mt-2 text-[13px] md:text-xl lg:text-[20px] text-[#AF630E] text-center">
        Hotel Rosewood <br/>W-2 Block, Barra Bypass Road, <br/>Saket Nagar, Kanpur, Uttar Pradesh
      </h2>

      <div className="flex flex-col items-center justify-center mt-2">
        <a
          href="https://maps.app.goo.gl/LrSZDhBgyNKA7vex6"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 text-[#AF630E] eb-garamond text-sm md:text-lg"
        >
          See the route
        </a>
      </div>
       <div className="flex flex-col justify-center items-center my-2">
                   <Image
                     src="/assets/border2.png"
                     alt="Decorative element"
                     width={100}
                     height={100}
                     className="object-cover"
                   />
                 </div>
      <h2 className="eb-garamond text-[#AF630E] text-sm md:text-xl lg:text-3xl text-center px-3">
       We warmly invite you to be a part of this auspicious Yagnopavit Sanskar ceremonyand grace the sacred occasion with your presence, love, and blessings.    </h2>

      <div className="flex flex-col items-center justify-center md:mt-10 lg:mt-15 mt-20">
        <a
          href="https://invitearc.com/"
          target="_blank"
          rel="noopener noreferrer"
          className=" flex items-center"
        >
          {" "}
          <img
            src="/assets/logo.png"
            alt="Wedding Logo"
            className="md:w-17 w-13"
          />
        </a>
      </div>

      <div className="mb-1 flex flex-col items-center justify-center gap-2 ">
        <a
          href="https://www.instagram.com/theinvitearc/"
          target="_blank"
          rel="noopener noreferrer"
          className=" flex items-center gap-3 font-serif text-[16px] text-[#D49900]"
        >
          <img
            src="/assets/instagram.png"
            alt="Instagram"
            className="object-contain h-4 w-5"
          />

          <span>Follow us on Instagram</span>
        </a>
      </div>

      <div className="flex justify-center items-center">
        <img
          src="/assets/hotel_bottom.webp"
          alt="icon"
          className="md:mt-20 mt-10 object-contain"
        />
      </div>
    </div>
  );
}
