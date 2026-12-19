import React, { useState } from 'react'
import Ecosystem from '../components/PeopleCom/Ecosystem'
import ImageCard from '../components/PeopleCom/ImageCard'

// Core imports
import Abishake from '../assets/people/Abishake.jpg'
import brathikan from '../assets/people/brathikan.jpg'
import padhmanand from '../assets/people/padhmanand.jpeg'
import krisnan from '../assets/people/krisnan.jpeg'
import sivakumar from '../assets/people/sivakumar-s.jpeg'
import kiranlal from '../assets/people/kiranlal.jpeg'
import saravanan from '../assets/people/saravanan-c.jpeg'
import sasikala from '../assets/people/sasikala.jpeg'
import avanthikaa from '../assets/people/Avanthikaa.png'

// Governing Council Imports
import shankar from '../assets/people/shankar-vanavarayar.jpeg'
import lakshmimeera from '../assets/people/lakshmi-meera.jpg'
import saravanand from '../assets/people/saravanan-d.png'
import kalyan from '../assets/people/kalyan-akkipeddi.jpeg'
import sharath from '../assets/people/sharath-nambiar.jpeg'
import saloni from '../assets/people/saloni-malhotra.jpg'
import pratim from '../assets/people/pratim-roy.jpeg'

// Core Team Additional Imports
import narmatha from '../assets/people/narmatha.jpeg'

// Advisory Team Additional Imports
import binesh from '../assets/people/binesh-c-j.jpeg'
import kumaresan from '../assets/people/kumaresan-k.jpeg'
import sukanya from '../assets/people/sukanya-devi-r.jpeg'
import ravichandiran from '../assets/people/ravichandiran-m.jpeg'
import preethi from '../assets/people/preethi-meena.jpeg'
import sreejana from '../assets/people/sreejana-s.jpeg'
import dhamotharan from '../assets/people/dhamotharan.jpg'
import arunkumar from '../assets/people/arunkumar.jpg'
import srinidhi from '../assets/people/srinidhi-c.jpeg'
import dayalarajan from '../assets/people/dayalarajan.jpeg'
import balun from '../assets/people/balu-n.jpeg'
import nethaji from '../assets/people/nethaji-subash.jpeg'
import sangeetha from '../assets/people/sangeetha.jpeg'
import losmelva from '../assets/people/los-melva-gomez.jpeg'
import jana from '../assets/people/Janarthanan.jpg'
import shakeel from '../assets/people/shakeel-akthar.jpeg'
import shivani from '../assets/people/shivani.jpeg'
import pradeep from '../assets/people/pradeep-k.jpeg'


// Interns Imports
import jananika from '../assets/people/jananika.jpeg'
import shaparna from '../assets/people/shaparna.jpeg'
import archana from '../assets/people/archana.jpeg'
import shivapriya from '../assets/people/shivapriya.jpeg'
import kalyanivarshini from '../assets/people/kalyani-varshini.jpeg'
import harini from '../assets/people/harini-k-v.jpeg'
import nithyasree from '../assets/people/nithyasree.jpeg'
import janadharani from '../assets/people/janadharani.jpeg'
import samuthrika from '../assets/people/samuthrika-shree.jpeg'
import sanjay from '../assets/people/sanjay.jpeg'
import aravind from '../assets/people/aravind.jpeg'
import kavin from '../assets/people/kavin.jpeg'
import abdulwahidh from '../assets/people/abdul-wahidh.jpeg'
import mariathanisha from '../assets/people/maria-thanisha.jpeg'
import mithra from '../assets/people/mithra R M.jpeg'
import { usePageMeta } from '../lib/usePageMeta';

const sectionsData = {
  governingCouncil: {
    id: "governingCouncil",
    label: "Governing Council",
    title: "Governing Council",
    description: "The governing body directing policies and strategic direction for Kumaraguru Institutions and Forge.",
    members: [
      { image: shankar, name: "Shankar Vanavarayar", role: ["President,", "Kumaraguru Institutions,", "Co-Founder, RIACT"], link: "https://www.linkedin.com/in/shankar-vanavarayar-85048884/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BlC4hhWdaQ%2FiPvYJsO8hhEQ%3D%3D" },
      { image: lakshmimeera, name: "Dr B L Lakshmi Meera", role: "CEO, Forge", link: "https://www.linkedin.com/in/lakshmimeera/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BuUlhE%2FshRqycg1aJ4YSSuQ%3D%3D" },
      { image: saravanand, name: "Dr D Saravanan", role: "Director (former Principal, KCT)", link: "https://www.linkedin.com/in/saravanan-d-1a30721a7/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3ByswXzXMVR6a%2Fhhrx6L8mYQ%3D%3D" },
      { image: kalyan, name: "Kalyan Akkipeddi", role: "Founder, ProtoVillage", link: "https://www.linkedin.com/in/kalyanakkipeddi/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BfbmDnKFtS8aMK5H47ZCTQw%3D%3D" },
      { image: sharath, name: "Sharath Nambiar", role: "Director, DakshinaChitra Heritage Museum" },
      { image: saloni, name: "Saloni Malhotra", role: "Co-Founder, Reboot Wellness", link: "https://www.linkedin.com/in/salonimalhotra/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B9Uyz6vldRni8mfU6v%2BS4ig%3D%3D" },
      { image: pratim, name: "Pratim Roy", role: "Founder Director, Keystone Foundation", link: "https://www.linkedin.com/in/pratim-roy-791aa76/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B63MILYOISUugN7eeXp%2FCTw%3D%3D" }
    ]
  },
  coreTeam: {
    id: "coreTeam",
    label: "Core Team",
    title: "Core Team",
    description: "The core execution team managing and coordinating RIACT programmes and operations.",
    members: [
      { image: brathikan, name: "Brathikan", role: "Founding Head, RIACT", link: "https://www.linkedin.com/in/brathikan/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BtqPgmwrVS3iLqtiVhkEgzQ%3D%3D" },
      { image: krisnan, name: "Krisnan K", role: "Associate Lead - Research & Innovation", link: "https://www.linkedin.com/in/krisnan/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BLZaKHmpSQcCqE1zKABZQyw%3D%3D" },
      { image: avanthikaa, name: "Avanthikaa K A", role: "Executive - Social Work, Coordinator - Asia region", link: "https://www.linkedin.com/in/avanthikaa-angusamy-b8a9aa190/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3Bht4kAvrBSeuvjx01O6GwOw%3D%3D" },
      { image: Abishake, name: "Abishake P", role: "Programme Executive", link: "https://www.linkedin.com/in/abishake-p-2012612a8/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BXRVubDXkRieih7gbbMjBdw%3D%3D" },
      { image: narmatha, name: "Narmatha K", role: "Outreach Executive", link: "https://www.linkedin.com/in/dr-narmatha-k-01b516106?utm_source=share_via&utm_content=profile&utm_medium=member_ios" }
    ]
  },
  advisoryTeam: {
    id: "advisoryTeam",
    label: "Advisory Team",
    title: "Advisory Team & Mentors",
    description: "Theme mentors and advisors from agriculture, inclusion, energy, sustainability, and more, guiding students through field immersion, problem analysis, and solution design.",
    members: [
      { image: sasikala, name: "Sasikala S", role: "Lead – Grants Operations", link: "https://www.linkedin.com/in/dr-s-sasikala-smieee-fie-aa644a76/" },
      { image: jana, name: "Janarthanan", role: "UK coordinator & Energy domain Advisor", link: "https://www.linkedin.com/in/connectwithjana/" },
      { image: losmelva, name: "Los Melva Gomez", role: "Coordinator, Andes region & Policy domain Advisor" },
      { image: saravanan, name: "Saravanan C", role: "Microcosm Senior Advisor - Agriculture & Smart City", link: "https://www.linkedin.com/in/saravanan-chandrasekaran-9b9a7014/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3Brk0gmUemSh%2Bhfx36bFRLpA%3D%3D" },
      { image: kiranlal, name: "Kiranlal S", role: "Advisor - Product Development", link: "https://www.linkedin.com/in/kiranlal-s/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BwkEQULCwQzCUaZQnwwaJ1g%3D%3D" },
      { image: sivakumar, name: "Sivakumar S", role: "Alumni Coordinator", link: "https://www.linkedin.com/in/dr-sivakumar-sadasivam-10834578/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BUyZQ%2BRB0TN6nuG9QHdzSUg%3D%3D" },
      { image: padhmanand, name: "Padhmanand", role: "Advisor - Academic Integration", link: "https://www.linkedin.com/in/padhmanand-sudhakar-1789a12a5/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BsR473MH3QouBbdybCBer4w%3D%3D" },
      { image: sangeetha, name: "Sangeetha N", role: "Mentor - Mechanical Design", link: "https://www.linkedin.com/in/dr-sangeetha-n-ab397258/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BVmFza2kkRk6hKZN6%2FVn7UA%3D%3D" },
      { image: nethaji, name: "Nethaji Subash M", role: "Mentor - Sustainability", link: "https://www.linkedin.com/in/nethaji-subash-292368152/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BT%2FB6M8zFTpKv7vGC0PLwUA%3D%3D" },
      { image: binesh, name: "Binesh C J", role: "Mentor - Community Engagement", link: "https://www.linkedin.com/in/binesh-c-j-347b71ba/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BFLoUY%2FzCQHOeSOS4LSpLTQ%3D%3D" },
      { image: kumaresan, name: "Kumaresan K", role: "Mentor - Biotechnology", link: "https://www.linkedin.com/in/dr-kumaresan-k-66a16356/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BRLO6RRWNR5WZO%2FxaEzSKBg%3D%3D" },
      { image: sukanya, name: "Sukanya Devi R", role: "Advisor - Sustainable Materials" },
      { image: ravichandiran, name: "Ravichandiran M", role: "Mentor - Electronics & Embedded Systems", link: "https://www.linkedin.com/in/ravi-c-muthukumarasamy-02224827a/" },
      { image: preethi, name: "Preethi Meena B", role: "Mentor - Field Partnerships & Community Programs", link: "https://www.linkedin.com/in/dr-b-preethi-meena-17058a15a/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B%2BtbiqeyOR3WQryIrhaynzA%3D%3D" },
      { image: sreejana, name: "Sreejana S", role: "Mentor - Research & Innovation", link: "https://www.linkedin.com/in/dr-sreejana-sasikumar-76201a179/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BmQHg4lE9TJiM2bDcMrdKWQ%3D%3D" },
      { image: dhamotharan, name: "Dhamotharan P G", role: "Advisor - Community Development", link: "https://www.linkedin.com/in/dr-p-g-dhamotharan-5017232b6/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B%2FZwy7iaVSRmYaQybIHkPHQ%3D%3D" },
      { image: pradeep, name: "Pradeep K", role: "Advisor - Chemical Sciences", link: "https://www.linkedin.com/in/pradeep-k-a81a9b202?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
      { image: arunkumar, name: "Arunkumar N", role: "Advisor -Sustainable Agriculture", link: "https://www.linkedin.com/in/dr-arunkumar-nagarathinam-9204252b3/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3ByBeAC9hjQ2CvCqyxxuC6iQ%3D%3D" },
      { image: srinidhi, name: "Srinidhi C", role: "Mentor - Socioeconomic Impact" },
      { image: dayalarajan, name: "Dayalarajan", role: "Advisor - Academics & Advanced Learning", link: "https://www.linkedin.com/in/dr-dayala-rajan/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BvOMm8LAlTlykJWfxkDs3SQ%3D%3D" },
      { image: balun, name: "Balu N", role: "Advisor - External Relations", link: "https://www.linkedin.com/in/dr-nanjan-balu-3772b51b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BdfTMNsqBSdaXvoE8wl0nZg%3D%3D" },
      { image: shivani, name: "Shivani", role: "Australian Coordinator - Biotechnology", link: "https://www.linkedin.com/in/shivani-sivakumar-aa0740217/" },
      { image: shakeel, name: "Shakeel Akthar S", role: "Advisor - Startup", link: "https://www.linkedin.com/in/shakeel-akthar-s/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BG2TenYOjT5aib%2FNYAAVzbA%3D%3D" }
    ]
  },
  interns: {
    id: "interns",
    label: "Interns",
    title: "Interns",
    description: "Young minds and developers contributing to development, analytics, outreach, marketing, and operations.",
    members: [
      { image: jananika, name: "Jananika E", role: "Operations & Coordination", link: "https://www.linkedin.com/in/jananika-elango-188b07314" },
      { image: shaparna, name: "Shaparna K", role: "Marketing Strategy & Communications", link: "https://www.linkedin.com/in/shaparna-k-mba/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BtFgunnAqSnaGS0RGWpnlsA%3D%3D" },
      { image: mithra, name: "Mithra R M", role: "Operations & Engagement", link: "https://www.linkedin.com/in/mithra-r-m-799204395?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
      { image: mariathanisha, name: "Maria Thanisha K", role: "Content & Communications", link: "https://www.linkedin.com/in/maria-thanisha-k-012772390?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
      { image: archana, name: "Archana A", role: "Outreach & Engagement", link: "https://www.linkedin.com/in/archana-09arumugam?utm_source=share_via&utm_content=profile&utm_medium=member_android11" },
      { image: shivapriya, name: "Shivapriya K", role: "Outreach & Engagement", link: "https://www.linkedin.com/in/shivapriya-k-s-62bab8236/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BN4qC%2Fh3SQ6qJZT5nYrRmFA%3D%3D" },
      { image: kalyanivarshini, name: "Kalyani Varshini B", role: "Project Coordination", link: "https://www.linkedin.com/in/kalyani-varshini-2159351a8/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BrPamAIhaSvyurCqhT2hxUA%3D%3D" },
      { image: harini, name: "Harini K V", role: "Analytics & Communications", link: "https://www.linkedin.com/in/harini-k-v-98876a2a3?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
      { image: nithyasree, name: "Nithyasree J", role: "Project Documentation", link: "https://www.linkedin.com/in/nithyasree06?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
      { image: janadharani, name: "Janadharani E", role: "Senior Full-Stack Developer", link: "https://www.linkedin.com/in/janadharani-e-07b618259/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BDNt%2BtJBSTgiwdQLJtJ8xuA%3D%3D" },
      { image: samuthrika, name: "Samuthrika Shree S", role: "Junior Full-Stack Developer", link: "https://www.linkedin.com/in/samuthrika-shrees-1b9643318?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
      { image: sanjay, name: "Sanjay A", role: "Junior Full-Stack Developer", link: "https://www.linkedin.com/in/sanjay-a-75713032a?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
      { image: aravind, name: "Aravind S", role: "Junior Full-Stack Developer", link: "https://www.linkedin.com/in/aravind-s-b7788a379" },
      { image: kavin, name: "Kavin Kumar J", role: "Junior Full-Stack Developer", link: "https://www.linkedin.com/in/kavin-kumar-7724a5367?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
      { image: abdulwahidh, name: "Abdul Wahidh D", role: "Junior Full-Stack Developer", link: "https://www.linkedin.com/in/abdul-wahidh-8a23852b8/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BgcILKwlMQIS1tZ%2F4w6Z2mQ%3D%3D" }
    ]
  }
};

export const People = () => {
  usePageMeta({
    name: 'People',
    path: '/people',
    description:
      'The people of RIACT at Kumaraguru Institutions, Coimbatore: the Governing Council, the core team, advisors and mentors, and the interns who work with them.',
  });
  const [activeTab, setActiveTab] = useState("governingCouncil");
  const currentSection = sectionsData[activeTab];

  return (
    <div className="bg-white">
      <Ecosystem />

      {/* =======================
          TOGGLE SELECTOR
      ======================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-4 flex justify-center">
        <div className="flex flex-wrap justify-center gap-2 sm:flex-nowrap sm:gap-0 sm:bg-gray-100 sm:p-1.5 sm:rounded-full sm:shadow-inner sm:border sm:border-gray-200 max-w-full">
          {Object.values(sectionsData).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-5 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 border sm:border-0
                ${activeTab === tab.id
                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                  : "bg-gray-100 border-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-200 sm:bg-transparent"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* =======================
          DYNAMIC TEAM SECTION
      ======================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">


        {/* Cards Flex Container */}
        {activeTab === 'coreTeam' ? (
          <div className="flex flex-col gap-8 sm:gap-12 items-center w-full">
            {/* First Row (3 cards) */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-12 max-w-7xl mx-auto">
              {currentSection.members.slice(0, 3).map((person, index) => (
                <div key={index} className="flex justify-center">
                  <ImageCard
                    image={person.image}
                    name={person.name}
                    role={person.role}
                    link={person.link}
                  />
                </div>
              ))}
            </div>
            {/* Second Row (2 cards) */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-12 max-w-7xl mx-auto">
              {currentSection.members.slice(3).map((person, index) => (
                <div key={index} className="flex justify-center">
                  <ImageCard
                    image={person.image}
                    name={person.name}
                    role={person.role}
                    link={person.link}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-4 sm:gap-12 max-w-7xl mx-auto">
            {currentSection.members.map((person, index) => (
              <div key={index} className="flex justify-center">
                <ImageCard
                  image={person.image}
                  name={person.name}
                  role={person.role}
                  link={person.link}
                />
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
