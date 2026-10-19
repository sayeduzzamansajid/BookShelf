import React from 'react';

function Footer() {
    return (
        <footer className="mt-auto bg-[#111111] border-t border-neutral-800 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-neutral-400">
                <div className="flex items-center gap-2">
                    <span className="font-display text-white text-sm uppercase">BOOKSHELF</span>
                    <span>— Batch 5 Assignment 4 Template</span>
                </div>
                <div>
                    <span>Built by Learn with Sumit</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;