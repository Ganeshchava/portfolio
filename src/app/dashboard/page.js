"use client";

import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  Users,
  Wallet,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  ArrowRight,
} from "lucide-react";

import API from "@/services/api";

export default function DashboardPage() {

  const [user, setUser] = useState(null);

  const [netWorth, setNetWorth] = useState(0);

  const [holdings, setHoldings] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    if (!storedUser) {

      window.location.href = "/login";

      return;
    }

    const parsedUser =
      JSON.parse(storedUser);

    setUser(parsedUser);

    fetchInvestorData(
      parsedUser.user_id
    );

  }, []);

  const fetchInvestorData = async (
    userId
  ) => {

    try {

      const response =
        await API.get(
          `/investors/user/${userId}`
        );

      const investor =
        response.data.investor;

      fetchDashboardData(
        investor.investor_id
      );

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };

  const fetchDashboardData = async (
    investorId
  ) => {

    try {

      const netWorthResponse =
        await API.get(
          `/investors/${investorId}/networth`
        );

      setNetWorth(
        netWorthResponse.data.total_net_worth || 0
      );

      const holdingsResponse =
        await API.get(
          `/investors/${investorId}/holdings`
        );

      setHoldings(
        holdingsResponse.data.holdings || []
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  if (loading) {

    return (

      <div className="min-h-screen bg-black flex items-center justify-center text-3xl font-bold text-white">

        Loading Dashboard...

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-black p-6 lg:p-10">

      <div className="bg-[#111111] rounded-[40px] shadow-2xl overflow-hidden flex min-h-[90vh]">

        {/* SIDEBAR */}

        <div className="w-[260px] bg-[#0a0a0a] border-r border-gray-800 flex flex-col justify-between p-8">

          <div>

            {/* LOGO */}

            <div className="flex items-center gap-3 mb-14">

              <img
                src="data:image/jpeg;base64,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"
                alt="KFintech Logo"
                className="w-100 h-14 object-contain"
              />

            </div>

            {/* MENU */}

            <div>

              <p className="text-xs font-semibold tracking-[3px] text-gray-500 mb-5">

                MAIN MENU

              </p>

              <div className="space-y-3">

                <SidebarItem
                  icon={<LayoutDashboard size={18} />}
                  label="Dashboard"
                  active
                />

                <SidebarItem
                  icon={<Users size={18} />}
                  label="Investors"
                />

                <SidebarItem
                  icon={<Wallet size={18} />}
                  label="Funds"
                />

                <SidebarItem
                  icon={<BarChart3 size={18} />}
                  label="Statistics"
                />
              </div>
            </div>

            {/* TEAMS */}

            <div className="mt-14">

              <p className="text-xs font-semibold tracking-[3px] text-gray-500 mb-5">

                TEAMS

              </p>

              <div className="space-y-4 text-gray-300">

                <div className="flex items-center gap-3">

                  <div className="w-2 h-2 rounded-full bg-orange-400"></div>

                  Portfolio Team
                </div>

                <div className="flex items-center gap-3">

                  <div className="w-2 h-2 rounded-full bg-violet-500"></div>

                  Development
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM */}

          <div className="space-y-4">

            <SidebarItem
              icon={<Settings size={18} />}
              label="Settings"
            />

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 text-gray-400 hover:text-red-500 transition"
            >

              <LogOut size={18} />

              Log Out
            </button>
          </div>
        </div>

        {/* MAIN CONTENT */}

        <div className="flex-1 p-8 lg:p-10 overflow-y-auto">

          {/* HEADER */}

          <div className="flex items-center justify-between mb-10">

            <div>

              <h2 className="text-5xl font-bold text-white">

                Analytics

              </h2>
            </div>

            <div className="flex items-center gap-4">

              <button className="w-12 h-12 rounded-2xl border border-gray-700 bg-[#1a1a1a] text-white flex items-center justify-center shadow-2xl">

                +

              </button>

              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">

                {user?.full_name?.charAt(0) || "G"}

              </div>
            </div>
          </div>

          {/* TOP CARDS */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

            {/* CARD 1 */}

            <div className="bg-[#1a1a1a] rounded-[30px] border border-gray-800 p-6 shadow-2xl">

              <div className="flex items-center justify-between mb-8">

                <h3 className="text-2xl font-semibold text-white">

                  Team
                  <br />
                  Payments

                </h3>

                <Bell
                  size={18}
                  className="text-white"
                />
              </div>

              <p className="text-gray-400 text-sm mb-8">

                Portfolio approvals

              </p>

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-full bg-gray-700"></div>

                <div className="w-10 h-10 rounded-full bg-gray-600"></div>

                <div className="w-10 h-10 rounded-full bg-gray-500"></div>

                <div className="text-sm font-semibold text-gray-300">

                  25+

                </div>
              </div>
            </div>

            {/* CARD 2 */}

            <div className="bg-[#1a1a1a] rounded-[30px] border border-gray-800 p-6 shadow-2xl">

              <div className="flex items-center justify-between mb-8">

                <div>

                  <h3 className="text-2xl font-semibold text-white">

                    Total Net Worth

                  </h3>
                </div>

                <div className="w-12 h-12 rounded-full bg-violet-500"></div>
              </div>

              <h2 className="text-4xl font-bold text-white mb-2">

                ₹{netWorth}

              </h2>

              <p className="text-green-400 text-sm mb-6">

                Portfolio Growing

              </p>

              <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">

                <ArrowRight size={18} />

              </button>
            </div>
          </div>

          {/* HOLDINGS TABLE */}

          <div className="bg-[#1a1a1a] rounded-[30px] p-8 shadow-2xl border border-gray-800">

            <div className="flex items-center justify-between mb-8">

              <h3 className="text-3xl font-bold text-white">

                Portfolio Holdings

              </h3>

              <div className="bg-[#2a2a2a] px-4 py-3 rounded-xl text-gray-400">

                Search

              </div>
            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="border-b border-gray-800 text-gray-500">

                    <th className="text-left py-5">
                      Fund
                    </th>

                    <th className="text-left py-5">
                      Units
                    </th>

                    <th className="text-left py-5">
                      NAV
                    </th>

                    <th className="text-left py-5">
                      Current Value
                    </th>

                    <th className="text-left py-5">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>

                  {
                    holdings.map((item) => (

                      <tr
                        key={item.fund_id}
                        className="border-b border-gray-900 hover:bg-[#222222] transition"
                      >

                        <td className="py-5 font-semibold text-white">

                          {item.fund_name}

                        </td>

                        <td className="py-5 text-gray-300">

                          {item.total_units}

                        </td>

                        <td className="py-5 text-gray-300">

                          ₹{item.latest_nav}

                        </td>

                        <td className="py-5 font-bold text-white">

                          ₹{item.current_value}

                        </td>

                        <td className="py-5">

                          <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold">

                            Active

                          </span>
                        </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({
  icon,
  label,
  active = false,
}) {

  return (

    <button
      className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition ${
        active
          ? "bg-white text-black font-semibold"
          : "text-gray-400 hover:bg-[#1a1a1a]"
      }`}
    >

      {icon}

      {label}

    </button>
  );
}