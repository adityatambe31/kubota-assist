import React from "react";
import Image from "next/image";
import Link from "next/link";

export const Header = () => {
  return (
    <header className="bg-orange-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left section - Logo and Title */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpg"
                alt="Kubota Logo"
                width={40}
                height={40}
                className="rounded-md"
                priority
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-tight">
                  IT Support
                </span>
                <span className="text-sm text-orange-100">Kubota Portal</span>
              </div>
            </div>
          </div>
          <Link href="/ticket" className="text-sm font-medium text-white hover:underline">
            Support ticket
          </Link>
        </div>
      </div>
    </header>
  );
};
