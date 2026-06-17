import React from "react"
import All from "./allone.jsx";
import InovaHubPremiumPage from "./pakges.jsx"
import Home from "./serviices.jsx"
import { Contact} from "./wroking.jsx";
import Project from "./about1.jsx";
import InovaHubPrivacyPolicy from "./orderpage.jsx";
import InovaHubTerms from "./terms.jsx";
import InovaHubSupport from "./support.jsx";
import PremiumInternshipPage from "./about1"
import  InovaHubAppShowcase from "./screenpage.jsx"
import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import CreatorCompetition from "./Creator.jsx";
import BlueTickPage from "./bluetick.jsx";
import ContactForm from "./contact.jsx";
import AdminDashboard from "./admindashboard.jsx";
import ChatApp from "./community.jsx";
import './App.css';
import Gallary from "./websit.jsx";

const router = createBrowserRouter(
  [
    {
      path:"/",
      element:<All/>,
      children:
      [
        {
          path:'/',
          element:<Home/>,
      
        },
        
        {
          path:'/project',
          element:<Project/>,
      
        },
        {
          path:'/working',
          element:<Contact/>,
      
        },
        {
          path:'/gallary',
          element:<Gallary/>,
      
        },
        {
          path:'/orderpage',
          element:<InovaHubPrivacyPolicy/>,
      
        },
         {
          path:'/terms',
          element:<InovaHubTerms/>,
      
        },
        {
          path:'/support',
          element:<InovaHubSupport/>,
      
        },
         {
          path:'/screenpage',
          element:< InovaHubAppShowcase/>,
      
        }
        ,
         {
          path:'/bluetick',
          element:< BlueTickPage/>,
      
        }
        ,
         {
          path:'/Creator',
          element:< CreatorCompetition/>,
      
        }
        ,
         {
          path:'/pakges',
          element:<InovaHubPremiumPage/>,
      
        }
        ,
        ,
         {
          path:'/about1',
          element:<PremiumInternshipPage/>,
      
        }
         ,
         {
          path:'/contact',
          element:<ContactForm/>,
      
        }
         ,
         {
          path:'/admindahsbaord',
          element:<AdminDashboard/>,
      
        }
         ,
         {
          path:'/appchat',
          element:<ChatApp/>,
      
        }
        
      
      ],
    }
  ]
)

function App() {
  

  return <RouterProvider router={router} />
}

export default App