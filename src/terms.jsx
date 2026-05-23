import React from "react";

export default function InovaHubTerms() {

const sections=[
"Accounts",
"Community Rules",
"Internships",
"Premium",
"Safety",
"Termination",
"Privacy",
"Contact"
]

return(

<div className="
bg-[#f8fcff]
min-h-screen
text-slate-900">


{/* HERO */}

<section className="
relative
overflow-hidden
px-6
md:px-16
py-24
border-b">

<div className="
absolute
top-0
left-0
w-[500px]
h-[500px]
bg-cyan-200/30
blur-[140px]
rounded-full"/>


<div className="
relative
max-w-6xl
mx-auto">

<div className="
inline-flex
bg-white
rounded-full
shadow-lg
px-5 py-2
mb-8">

📜 Terms • Safety • Responsibilities

</div>


<h1 className="
text-5xl
md:text-7xl
font-black">

Terms & Conditions

<span className="
block
text-blue-600">

InovaHub

</span>

</h1>


<p className="
mt-8
text-lg
text-gray-600
max-w-3xl">

These Terms & Conditions govern the use of
InovaHub communities, internships, creator tools,
messaging, subscriptions and platform services.

</p>


<p className="
mt-5
text-sm
text-gray-500">

Last Updated: May 2026

</p>

</div>

</section>





{/* QUICK NAV */}

<section className="
max-w-6xl
mx-auto
px-6
py-10">

<div className="
flex
flex-wrap
gap-4">

{sections.map(i=>(

<div
key={i}
className="
bg-white
shadow-md
rounded-full
px-5 py-3">

{i}

</div>

))}

</div>

</section>






<section className="
max-w-5xl
mx-auto
px-6
pb-32
space-y-16">


{/* ACCEPTANCE */}

<div>

<h2 className="
text-3xl
font-bold">

1. Acceptance of Terms

</h2>

<p className="
mt-5
text-gray-600">

By accessing or using InovaHub,
you agree to follow these Terms.

If you disagree,
do not use platform services.

</p>

</div>






{/* ACCOUNT */}

<div>

<h2 className="
text-3xl
font-bold">

2. User Accounts

</h2>

<ul className="
list-disc
ml-6
space-y-3
mt-5
text-gray-600">

<li>Provide accurate information.</li>

<li>Protect account credentials.</li>

<li>You are responsible for activity under your account.</li>

<li>Fake identities may lead to restrictions.</li>

</ul>

</div>






{/* COMMUNITY */}

<div>

<h2 className="
text-3xl
font-bold">

3. Community Guidelines

</h2>


<div className="
grid
md:grid-cols-2
gap-6
mt-8">

{[
"Respect members",
"No hate speech",
"No harassment",
"No scams",
"No harmful misinformation",
"No impersonation",
"Respect community rules",
"Constructive discussions"

].map(i=>(

<div
key={i}
className="
bg-white
rounded-3xl
shadow-lg
p-6">

✅ {i}

</div>

))}

</div>

</div>







{/* CHATS */}

<div>

<h2 className="
text-3xl
font-bold">

4. Messaging & Group Chats

</h2>

<p className="
mt-5
text-gray-600">

Users must avoid:

</p>

<ul className="
list-disc
ml-6
space-y-3
mt-5
text-gray-600">

<li>Sharing passwords</li>

<li>Fraud attempts</li>

<li>Spam messaging</li>

<li>Illegal content</li>

<li>Harassment or abuse</li>

</ul>

</div>







{/* INTERNSHIP */}

<div>

<h2 className="
text-3xl
font-bold">

5. Internships & Opportunities

</h2>

<p className="
mt-5
text-gray-600">

InovaHub may connect users with companies,
but does not guarantee employment,
selection or internship outcomes.

Users should independently verify offers.

</p>

</div>







{/* PREMIUM */}

<div>

<h2 className="
text-3xl
font-bold">

6. Premium Features & Subscriptions

</h2>

<p className="
mt-5
text-gray-600">

Premium access,
verified badges,
creator subscriptions or paid tools
may include separate pricing and renewal terms.

</p>

</div>








{/* CONTENT */}

<div>

<h2 className="
text-3xl
font-bold">

7. User Generated Content

</h2>

<ul className="
list-disc
ml-6
space-y-3
mt-5
text-gray-600">

<li>You retain ownership of uploaded content.</li>

<li>You grant platform rights to display content.</li>

<li>Illegal or harmful uploads may be removed.</li>

</ul>

</div>








{/* PROHIBITED */}

<div>

<h2 className="
text-3xl
font-bold">

8. Prohibited Activities

</h2>

<div className="
grid
md:grid-cols-2
gap-6
mt-8">

{[
"Spam",
"Fake jobs",
"Harassment",
"Malware",
"Illegal activity",
"Fraud",
"Copyright violations",
"Unauthorized scraping"

].map(i=>(

<div
key={i}
className="
bg-red-50
rounded-3xl
p-6">

❌ {i}

</div>

))}

</div>

</div>








{/* SAFETY */}

<div>

<h2 className="
text-3xl
font-bold">

9. Safety Measures

</h2>

<ul className="
list-disc
ml-6
space-y-3
mt-5
text-gray-600">

<li>Moderation systems</li>

<li>Spam prevention</li>

<li>Report tools</li>

<li>Account review mechanisms</li>

<li>Suspicious activity detection</li>

</ul>

</div>








{/* IP */}

<div>

<h2 className="
text-3xl
font-bold">

10. Intellectual Property

</h2>

<p className="
mt-5
text-gray-600">

Platform logos,
branding,
designs and proprietary systems
belong to InovaHub unless otherwise stated.

</p>

</div>








{/* TERMINATION */}

<div>

<h2 className="
text-3xl
font-bold">

11. Suspension & Termination

</h2>

<p className="
mt-5
text-gray-600">

Accounts violating policies
may be restricted,
suspended or permanently removed.

</p>

</div>








{/* LIABILITY */}

<div>

<h2 className="
text-3xl
font-bold">

12. Limitation of Liability

</h2>

<p className="
mt-5
text-gray-600">

InovaHub is not responsible for
user disputes,
third-party opportunities,
or losses arising from platform interactions.

</p>

</div>








{/* PRIVACY */}

<div>

<h2 className="
text-3xl
font-bold">

13. Privacy Policy

</h2>

<p className="
mt-5
text-gray-600">

Use of the platform is also governed by
the Privacy Policy.

</p>

</div>








{/* CHANGES */}

<div>

<h2 className="
text-3xl
font-bold">

14. Changes to Terms

</h2>

<p className="
mt-5
text-gray-600">

These Terms may be updated.
Continued platform use means acceptance
of revised terms.

</p>

</div>








{/* CONTACT */}

<div className="
bg-white
shadow-xl
rounded-[40px]
p-10">

<h2 className="
text-3xl
font-bold">

15. Contact

</h2>

<p className="
mt-5
text-gray-600">

Questions regarding terms:

</p>


<div className="
mt-8
space-y-3">

<p>Email: support@inovahub.app</p>

<p>Website: www.inovahub.app</p>

</div>

</div>

</section>






<footer className="
border-t
py-10
text-center
text-gray-500">

© 2026 InovaHub • Terms • Safety • Communities

</footer>

</div>

)

}