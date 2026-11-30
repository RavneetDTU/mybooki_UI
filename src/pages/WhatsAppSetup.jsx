import { Link } from "react-router-dom";
import Navigation from "../components/Navigation";
import Footer from "../components/landingpage/footer";
import BookSetupModal from "../components/landingpage/book-setup-modal";
import { useModalStore } from "../lib/store";

const CREDENTIALS = [
    {
        name: "Permanent access token",
        field: "System user token",
        where: "Business settings → Users → System users → Generate token",
        why: "Booki sends guest messages and submits campaign templates with this token. It stays on the Booki server. Your dashboard never shows it.",
        detail: "Create a system user, assign it to this WhatsApp account and this Meta app, and generate a token that does not expire. Turn on WhatsApp Business Messaging and WhatsApp Business Management.",
        links: [
            {
                label: "Open System users",
                href: "https://business.facebook.com/settings/system-users",
            },
        ],
    },
    {
        name: "Phone number ID",
        field: "Sender ID",
        where: "WhatsApp Manager → Phone numbers. Open your number. The Phone number ID is on that screen. The same ID is also on the app’s WhatsApp → API setup page.",
        why: "This is the ID Meta assigns to your sender. Guests still see your normal phone number. Booki sends from the ID.",
        detail: "Copy the numeric Phone number ID. Leave the phone number itself for your guests and for display in Booki.",
        links: [
            {
                label: "Open phone numbers",
                href: "https://business.facebook.com/wa/manage/phone-numbers/",
            },
            {
                label: "Open API setup",
                href: "https://developers.facebook.com/apps/",
            },
        ],
    },
    {
        name: "WhatsApp Business Account ID",
        field: "WABA ID",
        where: "Business settings → WhatsApp accounts, or the app’s WhatsApp → API setup page. Both screens show the account ID.",
        why: "Campaign templates live on this account. Booki creates them here and checks back when Meta approves or rejects one.",
        detail: "Without this ID, Booki can reply in a chat but cannot submit or sync the marketing templates a campaign needs.",
        links: [
            {
                label: "Open WhatsApp accounts",
                href: "https://business.facebook.com/latest/settings/whatsapp_account",
            },
            {
                label: "Open API setup",
                href: "https://developers.facebook.com/apps/",
            },
        ],
    },
    {
        name: "App secret",
        field: "App secret",
        where: "Meta for Developers → your app → App settings → Basic → App secret. Choose the restaurant app from the list.",
        why: "Meta signs every incoming chat with this secret. Booki accepts a message only when the signature matches.",
        detail: "Add the WhatsApp product to the app and connect the app to the same WhatsApp Business Account.",
        links: [
            {
                label: "Open your Meta apps",
                href: "https://developers.facebook.com/apps/",
            },
        ],
    },
    {
        name: "Verify token",
        field: "A phrase you choose",
        where: "You invent the phrase, then paste it into the app’s WhatsApp → Configuration webhook. Choose the restaurant app from the list.",
        why: "When Meta first connects, it asks Booki to repeat this phrase. A match tells Meta the webhook belongs to you.",
        detail: "Any private random phrase works. Booki enters the same phrase on the server. Meta stores it under the webhook configuration.",
        links: [
            {
                label: "Open your Meta apps",
                href: "https://developers.facebook.com/apps/",
            },
        ],
    },
];

const PREPARE = [
    {
        title: "A Meta Business Portfolio",
        text: "Open it in the restaurant’s legal name at business.facebook.com. The WhatsApp account, the app, and the system user all sit inside this portfolio.",
    },
    {
        title: "A WhatsApp Business Account",
        text: "Create it inside that portfolio. This is the account Booki connects. Marketing templates and the phone number belong to it.",
    },
    {
        title: "A phone number that can receive a code",
        text: "Meta texts or calls a registration code to this number. If the number is already open in the WhatsApp app or the WhatsApp Business app, remove it there or migrate it first. Cloud API and the phone app cannot both own the same number.",
    },
    {
        title: "Display name and business verification",
        text: "Meta reviews the name guests see, and asks for business documents. Verification is what lets messaging limits grow beyond the starter tier.",
    },
    {
        title: "A payment method in WhatsApp Manager",
        text: "Meta bills template messages on the WhatsApp account. Booki sends the campaign. The Meta invoice stays with the restaurant.",
    },
    {
        title: "The webhook address from Booki",
        text: "On the setup call Booki gives you a public address that ends in /webhook. In the Meta app, subscribe that address to messages and to message template status updates.",
    },
];

const STEPS = [
    {
        title: "Open the Meta business portfolio",
        text: "Use the restaurant’s legal name. You will add the WhatsApp account, the developer app, and the system user in this same portfolio.",
    },
    {
        title: "Add the WhatsApp Business Account and the phone number",
        text: "Register the number, set the display name guests will see, and start business verification. Add a card in WhatsApp Manager so Meta can bill template messages.",
    },
    {
        title: "Create a Meta app and add WhatsApp",
        text: "On developers.facebook.com create an app, add the WhatsApp product, and link it to this WhatsApp Business Account. Copy the App secret from App settings → Basic.",
    },
    {
        title: "Generate the permanent token",
        text: "In Business settings, create a system user. Assign the WhatsApp account and the app. Generate a token that does not expire, with WhatsApp Business Messaging and WhatsApp Business Management.",
    },
    {
        title: "Copy the two IDs",
        text: "From WhatsApp Manager → API setup, copy the Phone number ID and the WhatsApp Business Account ID. Keep them next to the token and the app secret.",
    },
    {
        title: "Choose a verify token and book the setup call",
        text: "Pick a private phrase. Bring the five values to the free setup call. Booki places them on the server, gives you the /webhook address, and you paste that address into the Meta app.",
    },
    {
        title: "Send a test message",
        text: "Message the restaurant number from your own phone. The chat should appear in the Booki WhatsApp inbox. That confirms Meta, the token, and the webhook are lined up.",
    },
    {
        title: "Submit a marketing template",
        text: "In Booki Marketing, draft a template with category Marketing and submit it. Meta reviews it. A campaign can send only after the status is Approved.",
    },
];

const AFTER = [
    {
        title: "Templates Meta has to approve",
        text: "A campaign sends a template, not a free-typed blast. In Booki the name is lowercase words with underscores, such as weekend_special. The category is Marketing. Placeholders look like {{1}} and {{2}}, in order, and each one needs an example, such as a guest name. You can add a short header, a footer, and buttons for a reply, a link, or a phone number. Meta reviews every template. Approval is a separate step from saving the draft.",
    },
    {
        title: "Guests who opted in",
        text: "Import a file with first name, last name, and phone number. Every person in that file is treated as opted in. Booki also keeps where they opted in, such as a website form, a booking checkbox, or a card at the restaurant. A number with no opt-in is left out. If someone replies STOP, Booki opts them out and tells them promotions will stop.",
    },
    {
        title: "The 24-hour reply window",
        text: "After a guest messages you, Booki can answer in normal chat for 24 hours. Booking chats and campaign replies both land in the WhatsApp inbox. When that window closes, the next message has to be an approved template again.",
    },
];

function WhatsAppGlyph({ className = "w-5 h-5" }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
    );
}

export default function WhatsAppSetup() {
    const { openBookSetup } = useModalStore();

    return (
        <div className="min-h-screen bg-snow pt-16">
            <Navigation />

            <section className="relative overflow-hidden">
                <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="pointer-events-none absolute top-24 -left-16 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 md:pt-16 md:pb-14">
                    <Link to="/" className="inline-flex items-center text-sm text-graphite/60 hover:text-graphite transition-colors mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1.5" aria-hidden="true">
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                        Back to home
                    </Link>

                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-600/20 text-emerald-700 text-sm font-medium">
                        <span className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                            <WhatsAppGlyph className="h-3.5 w-3.5" />
                        </span>
                        Restaurant WhatsApp onboarding
                    </div>

                    <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold text-graphite leading-tight max-w-3xl">
                        Connect your restaurant WhatsApp through Meta
                    </h1>
                    <p className="mt-4 text-base sm:text-lg text-graphite/70 leading-relaxed max-w-2xl">
                        Booki uses your own WhatsApp number for guest bookings and for marketing campaigns. The connection runs through Meta’s WhatsApp Cloud API. You collect five values from Meta. On a free setup call, Booki connects them.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={openBookSetup}
                            className="inline-flex items-center justify-center cursor-pointer bg-graphite text-white px-6 py-3 rounded-xl font-medium hover:bg-graphite/90 transition-colors shadow-lg"
                        >
                            Book free setup
                        </button>
                        <a
                            href="#credentials"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium border border-gray-200 bg-white text-graphite hover:bg-gray-50 transition-colors"
                        >
                            See what to collect from Meta
                        </a>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2 text-sm">
                        {[
                            ["#connect", "How it connects"],
                            ["#credentials", "Five values"],
                            ["#prepare", "What to prepare"],
                            ["#steps", "Setup steps"],
                            ["#campaigns", "Campaigns"],
                        ].map(([href, label]) => (
                            <a key={href} href={href} className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-graphite/80 hover:border-emerald-600/40 hover:text-emerald-700 transition-colors">
                                {label}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
                <div className="grid sm:grid-cols-3 gap-4">
                    {[
                        ["Guest bookings", "Guests message your number. Booki takes the name, date, time, and party size, and the chat shows in your WhatsApp inbox."],
                        ["Marketing campaigns", "You send an approved Marketing template to guests who opted in. Replies stay in one conversation."],
                        ["Your number, your Meta account", "The WhatsApp account stays in the restaurant’s Meta portfolio. Booki holds the token on the server so it can send and receive."],
                    ].map(([title, text]) => (
                        <div key={title} className="rounded-2xl bg-white border border-gray-200/80 p-5 shadow-sm">
                            <h2 className="text-base font-semibold text-graphite">{title}</h2>
                            <p className="mt-2 text-sm leading-relaxed text-graphite/70">{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="connect" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
                <h2 className="text-2xl sm:text-3xl font-semibold text-graphite">How the connection works</h2>
                <p className="mt-3 text-graphite/70 max-w-2xl">
                    Three places are involved. You own the first two. Booki runs the third.
                </p>
                <div className="mt-8 grid md:grid-cols-3 gap-4">
                    {[
                        ["1", "Your WhatsApp number", "The number guests already know. It is registered on a WhatsApp Business Account inside your Meta portfolio."],
                        ["2", "Meta Cloud API", "Meta holds the account, checks the token, approves templates, and delivers chats to Booki’s webhook."],
                        ["3", "Booki", "Booki sends campaigns, answers guests, and files bookings. The token never appears in the dashboard."],
                    ].map(([step, title, text]) => (
                        <div key={step} className="relative rounded-2xl bg-gradient-to-b from-white to-emerald-50/40 border border-emerald-600/15 p-5">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white text-sm font-semibold">{step}</span>
                            <h3 className="mt-4 text-lg font-semibold text-graphite">{title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-graphite/70">{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="credentials" className="scroll-mt-24 bg-white border-y border-gray-200/80">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                    <div className="max-w-2xl">
                        <p className="text-sm font-medium text-emerald-700">Bring these five to the setup call</p>
                        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-graphite">What you copy from Meta</h2>
                        <p className="mt-3 text-graphite/70 leading-relaxed">
                            Booki connects a restaurant with these five values. Treat the access token and the app secret like passwords. Share them on the setup call. If one is exposed, generate a new token in Meta and turn the old one off.
                        </p>
                    </div>

                    <ol className="mt-8 space-y-4">
                        {CREDENTIALS.map((item, index) => (
                            <li key={item.name} className="rounded-2xl border border-gray-200 bg-snow p-5 sm:p-6">
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div className="flex items-start gap-3">
                                        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-semibold">
                                            {index + 1}
                                        </span>
                                        <div>
                                            <h3 className="text-lg font-semibold text-graphite">{item.name}</h3>
                                            <p className="text-xs font-medium uppercase tracking-wide text-graphite/45 mt-0.5">{item.field}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="mt-3 text-sm leading-relaxed text-graphite/80">{item.why}</p>
                                <p className="mt-2 text-sm leading-relaxed text-graphite/70">{item.detail}</p>
                                <div className="mt-4 text-sm rounded-xl bg-white border border-gray-200 px-3 py-2.5 text-graphite">
                                    <p>
                                        <span className="font-medium text-indigo-700">Where to find it. </span>
                                        {item.where}
                                    </p>
                                    <div className="mt-2.5 space-y-2">
                                        {item.links.map((link) => (
                                            <a
                                                key={link.href + link.label}
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-start gap-2 text-indigo-700 hover:text-indigo-800"
                                            >
                                                <span className="mt-0.5 inline-flex shrink-0 items-center rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                                                    {link.label}
                                                </span>
                                                <span className="break-all underline underline-offset-2">{link.href}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <div className="mt-6 rounded-2xl bg-graphite text-white p-5 sm:p-6">
                        <h3 className="text-lg font-semibold">Hand this list to Booki</h3>
                        <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm text-white/80">
                            <li>Permanent access token</li>
                            <li>Phone number ID</li>
                            <li>WhatsApp Business Account ID</li>
                            <li>App secret</li>
                            <li>Verify token, the phrase you chose</li>
                            <li>The phone number guests will message</li>
                        </ul>
                        <p className="mt-4 text-sm text-white/60">
                            Booki uses Graph API v21.0. You do not pick that version. Booki also gives you the webhook address that ends in /webhook.
                        </p>
                    </div>
                </div>
            </section>

            <section id="prepare" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <h2 className="text-2xl sm:text-3xl font-semibold text-graphite">Have these ready in Meta first</h2>
                <p className="mt-3 text-graphite/70 max-w-2xl">
                    The five values only work once the account around them exists. Set these up before the call so the connection can be finished in one sitting.
                </p>
                <div className="mt-8 grid md:grid-cols-2 gap-4">
                    {PREPARE.map((item) => (
                        <div key={item.title} className="rounded-2xl bg-white border border-gray-200 p-5">
                            <h3 className="font-semibold text-graphite">{item.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-graphite/70">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="steps" className="scroll-mt-24 bg-white border-y border-gray-200/80">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                    <h2 className="text-2xl sm:text-3xl font-semibold text-graphite">Setup, in order</h2>
                    <p className="mt-3 text-graphite/70 max-w-2xl">
                        You do the Meta steps. Booki does the server steps on the call. No code on your side.
                    </p>
                    <ol className="mt-8 space-y-0">
                        {STEPS.map((step, index) => (
                            <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4">
                                <div className="flex flex-col items-center">
                                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white text-sm font-semibold">
                                        {index + 1}
                                    </span>
                                    {index < STEPS.length - 1 && <span className="w-px flex-1 bg-emerald-600/20 my-1" />}
                                </div>
                                <div className={index < STEPS.length - 1 ? "pb-8" : ""}>
                                    <h3 className="text-base font-semibold text-graphite pt-1.5">{step.title}</h3>
                                    <p className="mt-1.5 text-sm leading-relaxed text-graphite/70 max-w-2xl">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section id="campaigns" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <h2 className="text-2xl sm:text-3xl font-semibold text-graphite">Once WhatsApp is connected</h2>
                <p className="mt-3 text-graphite/70 max-w-2xl">
                    Campaigns run from Booki Marketing. Meta still has to approve the message, and only guests who opted in are included.
                </p>
                <div className="mt-8 space-y-4">
                    {AFTER.map((item) => (
                        <article key={item.title} className="rounded-2xl bg-white border border-gray-200 p-5 sm:p-6">
                            <h3 className="text-lg font-semibold text-graphite">{item.title}</h3>
                            <p className="mt-2 text-sm sm:text-base leading-relaxed text-graphite/70">{item.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-emerald-600 px-6 py-10 sm:px-10 text-white">
                    <h2 className="text-2xl sm:text-3xl font-semibold">Ready to connect the restaurant?</h2>
                    <p className="mt-3 max-w-xl text-white/85 leading-relaxed">
                        Book a free setup call. Have the token, both IDs, the app secret, and your verify token with you. Booki connects the account and you send the test message together.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                        <button
                            type="button"
                            onClick={openBookSetup}
                            className="inline-flex items-center justify-center cursor-pointer bg-white text-graphite px-6 py-3 rounded-xl font-medium hover:bg-white/90 transition-colors"
                        >
                            Book free setup
                        </button>
                        <Link
                            to="/"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium border border-white/30 text-white hover:bg-white/10 transition-colors"
                        >
                            Back to Booki
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
            <BookSetupModal />
        </div>
    );
}
