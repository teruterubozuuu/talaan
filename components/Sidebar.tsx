"use client";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from './ui/sidebar'
import Logo from './Logo'
import { ChevronsUpDown, CreditCard, LayoutGrid, MonitorIcon, MoonIcon, Palette, Sun, SunIcon, UserCircle, UserGroup } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuTrigger } from './ui/dropdown-menu'
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import { useTheme } from 'next-themes';


export default function SidebarComponent() {
    const { theme, setTheme } = useTheme();
    const router = useRouter();
    const signOut = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        toast.add({
            type: "info",
            description: "You signed out from Talaan"
        })

        router.replace("/login");
        router.refresh();
    }

    const items = [
        { id: 'dashboard', icon: <LayoutGrid />, label: "Dashboard", href: "/dashboard" },
        { id: 'customers', icon: <UserGroup />, label: "Customers", href: "/customers" },
        { id: 'transactions', icon: <CreditCard />, label: "Transactions", href: "/transactions" },
        { id: 'account', icon: <UserCircle />, label: "Account", href: "/account" },
    ]


    return (
        <Sidebar className='md:block hidden'>
            <SidebarHeader className='p-3'>
                <Logo />
            </SidebarHeader>
            <SidebarContent className='p-3'>
                <SidebarMenu className='space-y-2'>
                    {items.map((item) => (
                        <SidebarMenuItem key={item.id}>
                            <Link href={item.href}>
                                <SidebarMenuButton className='cursor-pointer'>{item.icon} {item.label}</SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                    ))
                    }

                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <DropdownMenu>
                    <DropdownMenuTrigger render={
                        <Button variant="ghost" className="flex justify-between cursor-pointer py-5">
                            <span className='text-start w-full'>Joylynne Esportuno</span>
                            <ChevronsUpDown />
                        </Button>
                    }
                    />
                    <DropdownMenuContent align='end'>
                        <DropdownMenuItem onClick={signOut} className="cursor-pointer">
                            Sign out
                        </DropdownMenuItem>
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger>
                                <Palette /> Theme
                            </DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                                <DropdownMenuContent>
                                    <DropdownMenuGroup>
                                        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                                        <DropdownMenuRadioGroup
                                            value={theme}
                                            onValueChange={setTheme}
                                        >
                                            <DropdownMenuRadioItem value="light">
                                                <SunIcon />
                                                Light
                                            </DropdownMenuRadioItem>
                                            <DropdownMenuRadioItem value="dark">
                                                <MoonIcon />
                                                Dark
                                            </DropdownMenuRadioItem>
                                            <DropdownMenuRadioItem value="system">
                                                <MonitorIcon />
                                                System
                                            </DropdownMenuRadioItem>
                                        </DropdownMenuRadioGroup>
                                    </DropdownMenuGroup>
                                </DropdownMenuContent>
                            </DropdownMenuPortal>
                        </DropdownMenuSub>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarFooter>
        </Sidebar>
    )
}
