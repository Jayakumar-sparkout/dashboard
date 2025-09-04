"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  icons,
  Map,
  Clipboard,
  PieChart,
  HistoryIcon,
  Settings2,
 LogIn,
  SquareTerminal,
  SmartphoneNfc,
  Bug
} from "lucide-react"
import { ThemeToggle } from "./themeToggle"
import Link from "next/link"
import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { url } from "inspector"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Playground",
      url: "playground",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "History",
          url: "/history",
    
        },
        {
          title: "Starred",
          url: "starred",
        },
        {
          title: "Settings",
          url: "/setting",
        },
      ],
    },
    {
      title: "Tasks",
      url: "Task",
      icon: Clipboard,
      items: [
        {
          title: "Tasks",
          url: "/task",
        },
      
      ],
    },
    {
      title: "Auth",
      url: "/auth",
      icon: LogIn,
      items: [
        {
          title: "User SignUp",
          url: "/auth/signup",
        },
        {
          title: "User Login",
          url: "/auth/login",
        },
        {
          title: "User Password",
          url: "/auth/password",
        }
      ],
    },
    {
      title:"Contact",
      url:'/contact',
      icon:SmartphoneNfc,
      items:[
        {
          title:"Contact",
          url:"/contact"
        }
      ]
    },
    {
      title:'Errors',
      url:"/404",
      icon:Bug,
      items:[
        {
          title:"Unautharized",
          url:'/401'
        },
        {
          title:"Forbidden",
          url:'/403'
        },
        {
          title:"Not Found",
          url:'/404'
        },
        {
          title:'Internal Server Error',
          url:'/500'
        },
        {
          title:'Maintenance Error',
          url:'/503'
        }
      ]
    },
    {
      title: "Settings",
       url: "setting",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "general",
        },
        {
          title: "Team",
          url: "team",
        },
        {
          title: "Billing",
          url: "/setting/billing",
        },
        {
          title: "Limits",
          url: "limits",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "design",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "sales",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "travel",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
        <ThemeToggle/>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}















