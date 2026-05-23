import React, { useState } from "react";

export default function InovaHubSupport() {

const [faq,setFaq]=useState(null);

const faqs=[
"How do I recover my account?",
"How to report a harmful community?",
"How internship scams are handled?",
"How premium subscriptions work?",
"How do I appeal account suspension?"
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
shadow-lg
rounded-full
px-5 py-2
mb-8">

🛟 Help • Safety • Support

</div>


<h1 className="
text-5xl
md:text-7xl
font-black">

InovaHub

<span className="
block
text-blue-600">

Support Center

</span>

</h1>


<p className="
mt-8
text-gray-600
max-w-3xl
text-lg">

Need help with communities,
internships, chats, subscriptions,
accounts or safety concerns?

Find support resources below.

</p>

</div>

</section>







{/* QUICK HELP */}

<section className="
max-w-6xl
mx-auto
px-6
py-20">

<h2 className="
text-4xl
font-bold
text-center">

How Can We Help?

</h2>


<div className="
grid
sm:grid-cols-2
lg:grid-cols-4
gap-8
mt-16">

{[
"Account Recovery",
"Communities",
"Internships",
"Payments",
"Bug Reports",
"Subscriptions",
"Chats",
"Safety Reports"

].map(i=>(

<div
key={i}
className="
bg-white
rounded-[35px]
shadow-xl
p-8
hover:-translate-y-2
transition">

{i}

</div>

))}

</div>

</section>







{/* CONTACT OPTIONS */}

<section className="
py-24
bg-blue-50
px-6">

<div className="
max-w-6xl
mx-auto">

<h2 className="
text-5xl
font-black
text-center">

Contact Support

</h2>


<div className="
grid
md:grid-cols-3
gap-8
mt-16">

<div className="
bg-white
rounded-[35px]
shadow-xl
p-8">

📧 Email Support

<p className="
mt-4
text-gray-600">

support@inovahub.app

</p>

<p className="
text-sm
mt-4
text-gray-500">

Response:
24–72 hrs

</p>

</div>



<div className="
bg-white
rounded-[35px]
shadow-xl
p-8">

💬 Live Chat

<p className="
mt-4
text-gray-600">

Available for premium users

</p>

</div>



<div className="
bg-white
rounded-[35px]
shadow-xl
p-8">

🚨 Safety Reports

<p className="
mt-4
text-gray-600">

Report harmful behavior urgently

</p>

</div>

</div>

</div>

</section>








{/* ACCOUNT HELP */}

<section className="
py-24
px-6
max-w-6xl
mx-auto">

<h2 className="
text-5xl
font-black">

Account Recovery

</h2>


<div className="
grid
md:grid-cols-3
gap-8
mt-12">

{[
"Forgot Password",
"Lost Email Access",
"Suspended Account"

].map(i=>(

<div
key={i}
className="
bg-white
shadow-xl
rounded-[35px]
p-8">

{i}

</div>

))}

</div>

</section>








{/* SAFETY */}

<section className="
py-24
bg-red-50
px-6">

<div className="
max-w-6xl
mx-auto">

<h2 className="
text-5xl
font-black">

Safety & Reporting

</h2>


<p className="
mt-8
text-gray-600">

Report immediately:

</p>


<div className="
grid
md:grid-cols-2
gap-8
mt-12">

{[
"Harassment",
"Fraud",
"Internship scams",
"Fake communities",
"Hate speech",
"Impersonation",
"Illegal activity",
"Unsafe content"

].map(i=>(

<div
key={i}
className="
bg-white
rounded-3xl
shadow-lg
p-6">

🚫 {i}

</div>

))}

</div>

</div>

</section>








{/* INTERNSHIP SUPPORT */}

<section className="
py-24
px-6
max-w-6xl
mx-auto">

<h2 className="
text-5xl
font-black">

Internship & Hiring Support

</h2>


<div className="
grid
md:grid-cols-2
gap-8
mt-16">

<div className="
bg-white
rounded-[35px]
shadow-xl
p-8">

Report suspicious internships

</div>


<div className="
bg-white
rounded-[35px]
shadow-xl
p-8">

Issues with applications

</div>

</div>

</section>








{/* BUG REPORT */}

<section className="
py-24
bg-blue-50
px-6">

<div className="
max-w-4xl
mx-auto">

<h2 className="
text-center
text-5xl
font-black">

Report Bugs

</h2>


<div className="
bg-white
rounded-[40px]
shadow-xl
p-10
mt-16">

<input
placeholder="Issue title"
className="
w-full
border
rounded-xl
p-4"/>


<textarea
placeholder="Describe issue"
className="
w-full
border
rounded-xl
p-4
mt-6
h-40"/>


<button className="
mt-6
bg-blue-600
text-white
px-8 py-4
rounded-xl">

Submit Report

</button>

</div>

</div>

</section>








{/* FAQ */}

<section className="
py-28
max-w-4xl
mx-auto
px-6">

<h2 className="
text-center
text-5xl
font-black">

FAQ

</h2>


<div className="
space-y-5
mt-16">

{faqs.map((q,i)=>(

<div
key={q}
className="
bg-white
rounded-3xl
shadow-lg">

<button
onClick={()=>
setFaq(
faq===i?null:i
)}
className="
w-full
text-left
p-8">

{q}

</button>


{faq===i&&(

<div className="
px-8
pb-8
text-gray-600">

Support answer here

</div>

)}

</div>

))}

</div>

</section>








{/* RESPONSE TIMES */}

<section className="
py-24
px-6">

<div className="
max-w-5xl
mx-auto
bg-white
rounded-[40px]
shadow-xl
p-12">

<h2 className="
text-4xl
font-bold">

Expected Support Times

</h2>


<div className="
grid
md:grid-cols-3
gap-8
mt-10">

<div>

General Support

<p className="text-gray-500">

24–72 hrs

</p>

</div>


<div>

Safety Reports

<p className="text-gray-500">

Priority review

</p>

</div>


<div>

Billing Issues

<p className="text-gray-500">

1–5 business days

</p>

</div>

</div>

</div>

</section>








{/* CTA */}

<section className="
py-32
px-6">

<div className="
bg-gradient-to-r
from-blue-600
to-cyan-500
rounded-[50px]
text-white
text-center
p-20">

<h2 className="
text-5xl
font-black">

Still Need Help?

</h2>


<button className="
bg-white
text-blue-600
px-10 py-5
rounded-2xl
mt-10">

Contact Support

</button>

</div>

</section>







<footer className="
border-t
py-10
text-center
text-gray-500">

© 2026 InovaHub Support Center

</footer>

</div>

)

}