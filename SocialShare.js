import React, { useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

/**
 * @framerDisableUnlink
 *
 * @framerIntrinsicWidth 724
 * @framerIntrinsicHeight 64
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight fit
 */

function SocialShareButtons(props) {
    const {
        platforms: propPlatforms,
        showText = true,
        buttonText: propButtonText,
        styleProperties,
        advancedColors,
        horizontalSpacing = 15,
        font,
        textColor,
        iconColor = "#FFFFFF",
    } = props

    const [copiedPlatform, setCopiedPlatform] = useState(null)

    const allPlatforms = [
        "Facebook",
        "Twitter",
        "Threads",
        "Bluesky",
        "LinkedIn",
        "Pinterest",
        "WhatsApp",
        "Reddit",
        "Tumblr",
        "VK",
        "Weibo",
        "Telegram",
        "LINE",
        "Buffer",
        "Flipboard",
        "Xing",
        "Email",
        "Mastodon",
    ]

    const defaultPlatforms = ["Facebook", "Twitter", "LinkedIn", "Pinterest"]
    const defaultButtonText = Object.fromEntries(
        allPlatforms.map((p) => [p, p])
    )

    const platforms =
        propPlatforms && propPlatforms.length > 0
            ? Array.from(new Set(propPlatforms))
            : defaultPlatforms

    const buttonText = { ...defaultButtonText, ...propButtonText }

    const {
        buttonWidth = 140,
        buttonHeight = 52,
        radius = 100,
        isFluid = false,
        alignment = "center",
    } = styleProperties || {}

    const platformColors = {
        Facebook: advancedColors?.facebookColor || "#0866FF",
        Twitter: advancedColors?.twitterColor || "#101318",
        Threads: advancedColors?.threadsColor || "#000000",
        Bluesky: advancedColors?.blueskyColor || "#0085FF",
        LinkedIn: advancedColors?.linkedInColor || "#0A66C2",
        Pinterest: advancedColors?.pinterestColor || "#E60019",
        WhatsApp: advancedColors?.whatsappColor || "#25D366",
        Reddit: advancedColors?.redditColor || "#FF4500",
        Tumblr: advancedColors?.tumblrColor || "#36465D",
        VK: advancedColors?.vkColor || "#0077FF",
        Weibo: advancedColors?.weiboColor || "#E6162D",
        Telegram: advancedColors?.telegramColor || "#0088CC",
        LINE: advancedColors?.lineColor || "#00C300",
        Buffer: advancedColors?.bufferColor || "#231F20",
        Flipboard: advancedColors?.flipboardColor || "#E12828",
        Xing: advancedColors?.xingColor || "#006567",
        Email: advancedColors?.emailColor || "#D44638",
        Mastodon: advancedColors?.mastodonColor || "#5A5AA3",
    }

    const iconSize = buttonHeight * 0.4

    // Inline SVG icons from Remix Icon
    const platformIcons = {
        Facebook: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M12.001 2C6.47813 2 2.00098 6.47715 2.00098 12C2.00098 16.9913 5.65783 21.1283 10.4385 21.8785V14.8906H7.89941V12H10.4385V9.79688C10.4385 7.29063 11.9314 5.90625 14.2156 5.90625C15.3097 5.90625 16.4541 6.10156 16.4541 6.10156V8.5625H15.1931C13.9509 8.5625 13.5635 9.33334 13.5635 10.1242V12H16.3369L15.8936 14.8906H13.5635V21.8785C18.3441 21.1283 22.001 16.9913 22.001 12C22.001 6.47715 17.5238 2 12.001 2Z" />
            </svg>
        ),
        Twitter: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M17.6874 3.0625L12.6907 8.77425L8.37045 3.0625H2.11328L9.58961 12.8387L2.50378 20.9375H5.53795L11.0068 14.6886L15.7863 20.9375H21.8885L14.095 10.6342L20.7198 3.0625H17.6874ZM16.6232 19.1225L5.65436 4.78217H7.45745L18.3034 19.1225H16.6232Z" />
            </svg>
        ),
        Threads: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M16.7051 11.1081C16.543 8.12137 14.911 6.41148 12.1708 6.39398C10.5193 6.3838 9.13771 7.08389 8.29233 8.36664L9.79941 9.40046C10.4334 8.43852 11.4342 8.24015 12.1593 8.24685C13.0616 8.2526 13.7425 8.51494 14.1832 9.02653C14.5038 9.39899 14.7183 9.91367 14.8245 10.5632C14.0246 10.4273 13.1594 10.3855 12.2345 10.4385C9.62919 10.5886 7.95426 12.1081 8.06675 14.2194C8.12384 15.2904 8.65739 16.2118 9.56906 16.8137C10.3399 17.3225 11.3326 17.5713 12.3644 17.515C13.727 17.4403 14.7959 16.9205 15.5416 15.9699C16.1079 15.248 16.4661 14.3125 16.6243 13.1338C17.2737 13.5257 17.7549 14.0414 18.0207 14.6613C18.4726 15.7151 18.499 17.4469 17.086 18.8587C15.848 20.0955 14.3598 20.6306 12.1108 20.6471C9.61601 20.6286 7.72924 19.8285 6.50253 18.269C5.35381 16.8088 4.76014 14.6996 4.73799 12C4.76014 9.30038 5.35381 7.19117 6.50253 5.73092C7.72924 4.17147 9.61597 3.37141 12.1107 3.35287C14.6236 3.37155 16.5433 4.17547 17.8169 5.74244C18.4415 6.51086 18.9123 7.47721 19.2227 8.60394L20.9888 8.13274C20.6125 6.74587 20.0205 5.55078 19.2148 4.55966C17.582 2.55073 15.1816 1.52134 12.1046 1.5C9.03385 1.52127 6.6725 2.55457 5.08614 4.57117C3.67451 6.3657 2.94634 8.87742 2.92188 12.0074C2.94634 15.1373 3.67451 17.6343 5.08614 19.4289C6.6725 21.4454 9.04616 22.4788 12.1169 22.5C14.847 22.4811 16.7713 21.7663 18.3566 20.1825C20.4307 18.1103 20.3682 15.513 19.6846 13.9185C19.1595 12.6943 18.1141 11.7129 16.7051 11.1081ZM12.2669 15.6648C11.125 15.7291 9.93869 15.2166 9.88019 14.1188C9.83684 13.3048 10.4595 12.3966 12.3369 12.2884C13.2594 12.2352 14.1138 12.2976 14.8701 12.463C14.6538 15.1648 13.3848 15.6035 12.2669 15.6648Z" />
            </svg>
        ),
        Bluesky: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M12 11.3884C11.0942 9.62673 8.62833 6.34423 6.335 4.7259C4.13833 3.17506 3.30083 3.4434 2.75167 3.69256C2.11583 3.9784 2 4.95506 2 5.52839C2 6.10339 2.315 10.2367 2.52 10.9276C3.19917 13.2076 5.61417 13.9776 7.83917 13.7309C4.57917 14.2142 1.68333 15.4017 5.48083 19.6292C9.65833 23.9542 11.2058 18.7017 12 16.0392C12.7942 18.7017 13.7083 23.7651 18.4442 19.6292C22 16.0392 19.4208 14.2142 16.1608 13.7309C18.3858 13.9784 20.8008 13.2076 21.48 10.9276C21.685 10.2376 22 6.10256 22 5.52923C22 4.95423 21.8842 3.97839 21.2483 3.6909C20.6992 3.44256 19.8617 3.17423 17.665 4.72423C15.3717 6.34506 12.9058 9.62756 12 11.3884Z" />
            </svg>
        ),
        LinkedIn: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M18.3362 18.339H15.6707V14.1622C15.6707 13.1662 15.6505 11.8845 14.2817 11.8845C12.892 11.8845 12.6797 12.9683 12.6797 14.0887V18.339H10.0142V9.75H12.5747V10.9207H12.6092C12.967 10.2457 13.837 9.53325 15.1367 9.53325C17.8375 9.53325 18.337 11.3108 18.337 13.6245V18.339H18.3362ZM7.00373 8.57475C6.14573 8.57475 5.45648 7.88025 5.45648 7.026C5.45648 6.1725 6.14648 5.47875 7.00373 5.47875C7.85873 5.47875 8.55173 6.1725 8.55173 7.026C8.55173 7.88025 7.85798 8.57475 7.00373 8.57475ZM8.34023 18.339H5.66723V9.75H8.34023V18.339ZM19.6697 3H4.32923C3.59498 3 3.00098 3.5805 3.00098 4.29675V19.7033C3.00098 20.4202 3.59498 21 4.32923 21H19.6675C20.401 21 21.001 20.4202 21.001 19.7033V4.29675C21.001 3.5805 20.401 3 19.6675 3H19.6697Z" />
            </svg>
        ),
        Pinterest: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M13.3717 2.09442C8.42512 1.41268 3.73383 4.48505 2.38064 9.29256C1.02745 14.1001 3.42711 19.1692 8.00271 21.1689C7.94264 20.4008 7.99735 19.628 8.16502 18.8761C8.34964 18.0374 9.46121 13.4132 9.46121 13.4132C9.23971 12.9173 9.12893 12.379 9.13659 11.8359C9.13659 10.3509 9.99353 9.24295 11.0597 9.24295C11.4472 9.23718 11.8181 9.40028 12.0758 9.68981C12.3335 9.97934 12.4526 10.3667 12.402 10.751C12.402 11.6512 11.8236 13.0131 11.5228 14.2903C11.4014 14.7656 11.5131 15.2703 11.8237 15.65C12.1343 16.0296 12.6069 16.2389 13.0967 16.2139C14.9944 16.2139 16.2675 13.7825 16.2675 10.9126C16.2675 8.71205 14.8098 7.0655 12.1243 7.0655C10.826 7.01531 9.56388 7.4996 8.63223 8.40543C7.70057 9.31126 7.18084 10.5595 7.19423 11.859C7.16563 12.5722 7.39566 13.2717 7.84194 13.8287C8.01361 13.9564 8.07985 14.1825 8.00425 14.3827C7.9581 14.5673 7.84194 15.0059 7.79578 15.1675C7.77632 15.278 7.70559 15.3728 7.60516 15.4228C7.50473 15.4729 7.38651 15.4724 7.28654 15.4214C5.9019 14.8674 5.24957 13.3439 5.24957 11.6051C5.24957 8.75822 7.63424 5.3497 12.4036 5.3497C16.1998 5.3497 18.723 8.1273 18.723 11.0972C18.723 15.0059 16.5468 17.9451 13.3298 17.9451C12.3526 17.9761 11.4273 17.5061 10.8759 16.6986C10.8759 16.6986 10.2974 19.0146 10.1835 19.4531C9.95101 20.2099 9.60779 20.9281 9.16505 21.5844C10.0877 21.8643 11.0471 22.0044 12.0113 22C14.6636 22.0017 17.2078 20.9484 19.0829 19.072C20.958 17.1957 22.0099 14.6504 22.0069 11.9975C22.004 7.00306 18.3183 2.77616 13.3717 2.09442Z" />
            </svg>
        ),
        WhatsApp: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M12.001 2C17.5238 2 22.001 6.47715 22.001 12C22.001 17.5228 17.5238 22 12.001 22C10.1671 22 8.44851 21.5064 6.97086 20.6447L2.00516 22L3.35712 17.0315C2.49494 15.5536 2.00098 13.8345 2.00098 12C2.00098 6.47715 6.47813 2 12.001 2ZM8.59339 7.30019L8.39232 7.30833C8.26293 7.31742 8.13607 7.34902 8.02057 7.40811C7.93392 7.45244 7.85348 7.51651 7.72709 7.63586C7.60774 7.74855 7.53857 7.84697 7.46569 7.94186C7.09599 8.4232 6.89729 9.01405 6.90098 9.62098C6.90299 10.1116 7.03043 10.5884 7.23169 11.0336C7.63982 11.9364 8.31288 12.8908 9.20194 13.7759C9.4155 13.9885 9.62473 14.2034 9.85034 14.402C10.9538 15.3736 12.2688 16.0742 13.6907 16.4482C13.6907 16.4482 14.2507 16.5342 14.2589 16.5347C14.4444 16.5447 14.6296 16.5313 14.8153 16.5218C15.1066 16.5068 15.391 16.428 15.6484 16.2909C15.8139 16.2028 15.8922 16.159 16.0311 16.0714C16.0311 16.0714 16.0737 16.0426 16.1559 15.9814C16.2909 15.8808 16.3743 15.81 16.4866 15.6934C16.5694 15.6074 16.6406 15.5058 16.6956 15.3913C16.7738 15.2281 16.8525 14.9166 16.8838 14.6579C16.9077 14.4603 16.9005 14.3523 16.8979 14.2854C16.8936 14.1778 16.8047 14.0671 16.7073 14.0201L16.1258 13.7587C16.1258 13.7587 15.2563 13.3803 14.7245 13.1377C14.6691 13.1124 14.6085 13.1007 14.5476 13.097C14.4142 13.0888 14.2647 13.1236 14.1696 13.2238C14.1646 13.2218 14.0984 13.279 13.3749 14.1555C13.335 14.2032 13.2415 14.3069 13.0798 14.2972C13.0554 14.2955 13.0311 14.292 13.0074 14.2858C12.9419 14.2685 12.8781 14.2457 12.8157 14.2193C12.692 14.1668 12.6486 14.1469 12.5641 14.1105C11.9868 13.8583 11.457 13.5209 10.9887 13.108C10.8631 12.9974 10.7463 12.8783 10.6259 12.7616C10.2057 12.3543 9.86169 11.9211 9.60577 11.4938C9.5918 11.4705 9.57027 11.4368 9.54708 11.3991C9.50521 11.331 9.45903 11.25 9.44455 11.1944C9.40738 11.0473 9.50599 10.9291 9.50599 10.9291C9.50599 10.9291 9.74939 10.663 9.86248 10.5183C9.97128 10.379 10.0652 10.2428 10.125 10.1457C10.2428 9.95633 10.2801 9.76062 10.2182 9.60963C9.93764 8.92565 9.64818 8.24536 9.34986 7.56894C9.29098 7.43545 9.11585 7.33846 8.95659 7.32007C8.90265 7.31384 8.84875 7.30758 8.79459 7.30402C8.66053 7.29748 8.5262 7.29892 8.39232 7.30833L8.59339 7.30019Z" />
            </svg>
        ),
        Reddit: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M17.2539 0.899902C18.5668 0.899902 19.6316 1.96405 19.6318 3.27687C19.6317 4.58978 18.5668 5.65482 17.2539 5.65482C16.1306 5.65482 15.1909 4.87499 14.9424 3.82766C13.5597 4.01397 12.4902 5.19938 12.4902 6.63237C12.4901 6.63491 12.4884 6.63766 12.4883 6.64018C14.6161 6.71893 16.5617 7.31815 18.1025 8.27203C18.6682 7.83745 19.3761 7.57873 20.1445 7.57867C21.9976 7.57867 23.5 9.08109 23.5 10.9342C23.4999 12.2727 22.7158 13.4281 21.582 13.9664C21.4749 17.8644 17.2317 20.9995 12.0088 20.9997C6.78922 20.9997 2.54712 17.8687 2.43457 13.9742C1.29198 13.4392 0.500107 12.2792 0.5 10.9342C0.500017 9.08111 2.00243 7.5787 3.85547 7.57867C4.62712 7.57867 5.33746 7.84005 5.9043 8.27789C7.43009 7.33076 9.35438 6.73323 11.46 6.64409C11.4598 6.64061 11.459 6.63687 11.459 6.63335C11.459 4.63684 12.9818 2.98832 14.9268 2.78957C15.1518 1.71052 16.1081 0.89991 17.2539 0.899902ZM12.0078 15.7164C10.8425 15.7164 9.72472 15.7734 8.69238 15.8785C8.51571 15.896 8.40381 16.0793 8.47266 16.2428C9.05146 17.6248 10.4169 18.5963 12.0078 18.5963C13.5988 18.5963 14.9655 17.6249 15.543 16.2428C15.612 16.0792 15.4987 15.8959 15.3232 15.8785C14.2896 15.7734 13.1732 15.7164 12.0078 15.7164ZM7.5752 10.9137C6.6347 10.9137 5.82654 11.7039 5.77051 12.9117C5.71483 14.1194 6.43257 14.776 7.37305 14.776C8.25466 14.7759 9.01895 14.3896 9.15723 13.3463L9.17676 13.1305C9.23263 11.9225 8.51568 10.9138 7.5752 10.9137ZM16.4424 10.9137C15.5018 10.9137 14.7849 11.9225 14.8408 13.1305L14.8594 13.3463C14.9977 14.3896 15.7629 14.7759 16.6445 14.776C17.585 14.776 18.3018 14.1194 18.2461 12.9117C18.1901 11.7039 17.3829 10.9137 16.4424 10.9137Z" />
            </svg>
        ),
        Tumblr: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M6.27051 7.62976C8.86829 7.07312 10.816 4.76401 10.816 2H13.8463V7.15152H17.4826V10.7879H13.8463V16.2424C13.8463 16.7566 14.044 17.4493 14.7554 17.9091C15.2296 18.2156 16.2397 18.3671 17.7857 18.3636V22H13.5432C11.0329 22 8.99778 19.9649 8.99778 17.4545V10.7879H6.27051V7.62976Z" />
            </svg>
        ),
        VK: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M4.26 4.26C3 5.532 3 7.566 3 11.64V12.36C3 16.428 3 18.462 4.26 19.74C5.532 21 7.566 21 11.64 21H12.36C16.428 21 18.462 21 19.74 19.74C21 18.468 21 16.434 21 12.36V11.64C21 7.572 21 5.538 19.74 4.26C18.468 3 16.434 3 12.36 3H11.64C7.572 3 5.538 3 4.26 4.26ZM6.03613 8.47817H8.10013C8.16613 11.9102 9.67813 13.3622 10.8781 13.6622V8.47817H12.8161V11.4362C13.9981 11.3102 15.2461 9.96017 15.6661 8.47217H17.5981C17.4406 9.24243 17.1259 9.97193 16.6737 10.6151C16.2216 11.2582 15.6416 11.8012 14.9701 12.2102C15.7195 12.5831 16.3813 13.1107 16.9118 13.7582C17.4424 14.4056 17.8297 15.1581 18.0481 15.9662H15.9181C15.4621 14.5442 14.3221 13.4402 12.8161 13.2902V15.9662H12.5821H12.5761C8.47213 15.9662 6.13213 13.1582 6.03613 8.47817Z" />
            </svg>
        ),
        Weibo: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M4.27799 8.59201C7.05085 5.8217 10.282 4.55876 11.4966 5.77587C12.0338 6.31312 12.0848 7.23996 11.741 8.34757C11.5628 8.9052 12.2655 8.5971 12.2655 8.5971C14.5062 7.66008 16.4618 7.60407 17.1747 8.62511C17.5541 9.16746 17.5184 9.93133 17.1671 10.8149C17.0041 11.2223 17.2154 11.2859 17.5261 11.3776C18.789 11.7697 20.1945 12.7144 20.1945 14.3822C20.1945 17.1448 16.2148 20.6205 10.2311 20.6205C5.66569 20.6205 1.00098 18.4078 1.00098 14.7692C1.00098 12.8671 2.20535 10.6672 4.27799 8.59201ZM16.4108 14.3338C16.174 11.9429 13.0294 10.2954 9.38829 10.657C5.74717 11.016 2.9845 13.2465 3.2213 15.6375C3.4581 18.0309 6.60271 19.6758 10.2438 19.3168C13.885 18.9552 16.6451 16.7247 16.4108 14.3338ZM6.16221 14.4382C6.91589 12.9104 8.87395 12.0473 10.6079 12.4979C12.4005 12.9614 13.3146 14.6521 12.5838 16.2969C11.8403 17.98 9.70148 18.8763 7.88856 18.2906C6.13674 17.7254 5.39579 15.9965 6.16221 14.4382ZM8.8765 15.0162C8.31378 14.7794 7.58556 15.0238 7.23672 15.5687C6.88279 16.1162 7.0483 16.7705 7.60847 17.0252C8.17628 17.2823 8.93252 17.0379 9.2839 16.4752C9.63019 15.9074 9.44686 15.2581 8.8765 15.0162ZM10.2642 14.4382C10.0478 14.3542 9.77787 14.456 9.65056 14.6699C9.52834 14.8838 9.59709 15.1282 9.81352 15.2173C10.0325 15.309 10.3151 15.2046 10.4424 14.9856C10.5647 14.7666 10.4857 14.5197 10.2642 14.4382ZM15.9576 2.92408C17.9258 2.50649 20.0545 3.12017 21.5008 4.71918C22.947 6.31822 23.3341 8.50034 22.7204 10.4228C22.5796 10.8639 22.1036 11.1075 21.6612 10.9626C21.2181 10.8174 20.9762 10.3438 21.1188 9.90078C21.5568 8.54108 21.2806 6.98652 20.2531 5.84971C19.2244 4.71154 17.712 4.27613 16.3115 4.57404C15.8558 4.67099 15.41 4.37994 15.3109 3.92475C15.2115 3.46897 15.5018 3.02078 15.9576 2.92408ZM16.584 5.84971C17.5414 5.64601 18.5802 5.94392 19.283 6.72307C19.9858 7.50222 20.1742 8.56655 19.8737 9.49847C19.7511 9.87865 19.3409 10.089 18.9596 9.96443C18.5777 9.83967 18.3714 9.43227 18.4962 9.04779C18.6464 8.59201 18.5522 8.07258 18.2085 7.69064C17.8622 7.31125 17.3555 7.16611 16.887 7.26542C16.4949 7.35199 16.1104 7.09991 16.0263 6.71034C15.9423 6.31822 16.1917 5.93316 16.584 5.84971Z" />
            </svg>
        ),
        Telegram: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M2.14753 11.8099C7.3949 9.52374 10.894 8.01654 12.6447 7.28833C17.6435 5.20916 18.6822 4.84799 19.3592 4.83606C19.5081 4.83344 19.8411 4.87034 20.0567 5.04534C20.2388 5.1931 20.2889 5.39271 20.3129 5.5328C20.3369 5.6729 20.3667 5.99204 20.343 6.2414C20.0721 9.08763 18.9 15.9947 18.3037 19.1825C18.0514 20.5314 17.5546 20.9836 17.0736 21.0279C16.0283 21.1241 15.2345 20.3371 14.2221 19.6735C12.6379 18.635 11.7429 17.9885 10.2051 16.9751C8.42795 15.804 9.58001 15.1603 10.5928 14.1084C10.8579 13.8331 15.4635 9.64397 15.5526 9.26395C15.5637 9.21642 15.5741 9.03926 15.4688 8.94571C15.3636 8.85216 15.2083 8.88415 15.0962 8.9096C14.9373 8.94566 12.4064 10.6184 7.50365 13.928C6.78528 14.4212 6.13461 14.6616 5.55163 14.649C4.90893 14.6351 3.67265 14.2856 2.7536 13.9869C1.62635 13.6204 0.730432 13.4267 0.808447 12.8044C0.849081 12.4803 1.29544 12.1488 2.14753 11.8099Z" />
            </svg>
        ),
        LINE: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M18.6635 10.8404C18.6635 11.1279 18.4293 11.3654 18.1385 11.3654H16.676V12.3029H18.1385C18.4293 12.3029 18.6635 12.5387 18.6635 12.8279C18.6635 13.1145 18.4293 13.352 18.1385 13.352H16.1501C15.8626 13.352 15.6276 13.1145 15.6276 12.8279V8.85202C15.6276 8.56452 15.8626 8.32702 16.1526 8.32702H18.141C18.4293 8.32702 18.6635 8.56452 18.6635 8.85202C18.6635 9.14286 18.4293 9.37702 18.1385 9.37702H16.676V10.3145H18.1385C18.4293 10.3145 18.6635 10.552 18.6635 10.8404ZM14.566 13.3245C14.5126 13.342 14.4551 13.3504 14.4001 13.3504C14.2243 13.3504 14.0743 13.2754 13.9751 13.142L11.9393 10.3779V12.8279C11.9393 13.1145 11.7068 13.352 11.4135 13.352C11.1251 13.352 10.8918 13.1145 10.8918 12.8279V8.85202C10.8918 8.62702 11.036 8.42702 11.2501 8.35619C11.3001 8.33702 11.3635 8.32869 11.4118 8.32869C11.5743 8.32869 11.7243 8.41536 11.8243 8.54036L13.876 11.3154V8.85202C13.876 8.56452 14.111 8.32702 14.401 8.32702C14.6885 8.32702 14.926 8.56452 14.926 8.85202V12.8279C14.926 13.0529 14.781 13.2529 14.566 13.3245ZM9.61598 13.352C9.32848 13.352 9.09348 13.1145 9.09348 12.8279V8.85202C9.09348 8.56452 9.32848 8.32702 9.61848 8.32702C9.90681 8.32702 10.1418 8.56452 10.1418 8.85202V12.8279C10.1418 13.1145 9.90681 13.352 9.61598 13.352ZM8.08681 13.352H6.09848C5.81098 13.352 5.57348 13.1145 5.57348 12.8279V8.85202C5.57348 8.56452 5.81098 8.32702 6.09848 8.32702C6.38848 8.32702 6.62348 8.56452 6.62348 8.85202V12.3029H8.08681C8.37681 12.3029 8.61098 12.5387 8.61098 12.8279C8.61098 13.1145 8.37598 13.352 8.08681 13.352ZM12.001 2.57202C6.48848 2.57202 2.00098 6.21452 2.00098 10.6904C2.00098 14.6995 5.55931 18.0587 10.3635 18.697C10.6893 18.7654 11.1326 18.912 11.2451 19.1887C11.3451 19.4395 11.311 19.827 11.2768 20.0887L11.1401 20.9387C11.1026 21.1895 10.9401 21.927 12.0143 21.4762C13.0901 21.027 17.7776 18.0779 19.8776 15.6637C21.3143 14.0895 22.001 12.477 22.001 10.6904C22.001 6.21452 17.5135 2.57202 12.001 2.57202Z" />
            </svg>
        ),
        Buffer: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M5.00012 7L12.0001 3L19.0001 7L12.0001 11L5.00012 7ZM5.00012 12L12.0001 16L19.0001 12L12.0001 8L5.00012 12ZM5.00012 17L12.0001 21L19.0001 17L12.0001 13L5.00012 17Z" />
            </svg>
        ),
        Flipboard: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill="none"
                stroke={iconColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M3.973 3h16.054c.537 0 .973 .436 .973 .973v4.052a.973 .973 0 0 1 -.973 .973h-5.025v4.831c0 .648 -.525 1.173 -1.173 1.173h-4.829v5.025a.973 .973 0 0 1 -.974 .973h-4.053a.973 .973 0 0 1 -.973 -.973v-16.054c0 -.537 .436 -.973 .973 -.973" />
            </svg>
        ),
        Xing: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M20.4619 3.23071C20.6158 3.23071 20.7696 3.30764 20.8465 3.38456C20.9235 3.53841 20.9235 3.69225 20.8465 3.8461L14.7696 14.6153L18.6158 21.6923C18.6927 21.8461 18.6927 21.9999 18.6158 22.1538C18.5388 22.2307 18.385 22.3076 18.2311 22.3076H15.4619C15.0773 22.3076 14.8465 21.9999 14.6927 21.7692L10.7696 14.6153C11.0004 14.3076 16.9235 3.76917 16.9235 3.76917C17.0773 3.46148 17.3081 3.23071 17.6927 3.23071H20.4619ZM8.92345 6.99994C9.30807 6.99994 9.53884 7.30764 9.69268 7.53841L11.6158 10.8461C11.4619 10.9999 8.61576 16.0769 8.61576 16.0769C8.46191 16.3076 8.23114 16.6153 7.84653 16.6153H5.15422C5.00038 16.6153 4.84653 16.5384 4.76961 16.4615C4.69268 16.3076 4.69268 16.1538 4.76961 15.9999L7.61576 10.8461L5.76961 7.61533C5.69268 7.46148 5.69268 7.30764 5.76961 7.15379C5.84653 7.07687 6.00038 6.99994 6.15422 6.99994H8.92345Z" />
            </svg>
        ),
        Email: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M3 3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3ZM12.0606 11.6829L5.64722 6.2377L4.35278 7.7623L12.0731 14.3171L19.6544 7.75616L18.3456 6.24384L12.0606 11.6829Z" />
            </svg>
        ),
        Mastodon: (
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={iconColor}
            >
                <path d="M21.2595 13.9898C20.9852 15.4006 18.8033 16.9446 16.2974 17.2439C14.9907 17.3998 13.7041 17.5431 12.3321 17.4802C10.0885 17.3774 8.31809 16.9446 8.31809 16.9446C8.31809 17.163 8.33156 17.371 8.3585 17.5655C8.65019 19.7797 10.5541 19.9124 12.3576 19.9742C14.1779 20.0365 15.7987 19.5254 15.7987 19.5254L15.8735 21.1711C15.8735 21.1711 14.6003 21.8548 12.3321 21.9805C11.0814 22.0493 9.52849 21.9491 7.71973 21.4703C3.79684 20.432 3.12219 16.2504 3.01896 12.0074C2.98749 10.7477 3.00689 9.55981 3.00689 8.56632C3.00689 4.22771 5.84955 2.95599 5.84955 2.95599C7.2829 2.29772 9.74238 2.0209 12.2993 2H12.3621C14.919 2.0209 17.3801 2.29772 18.8133 2.95599C18.8133 2.95599 21.6559 4.22771 21.6559 8.56632C21.6559 8.56632 21.6916 11.7674 21.2595 13.9898ZM18.3029 8.9029C18.3029 7.82924 18.0295 6.97604 17.4805 6.34482C16.9142 5.71359 16.1726 5.39001 15.2522 5.39001C14.187 5.39001 13.3805 5.79937 12.8473 6.61819L12.3288 7.48723L11.8104 6.61819C11.2771 5.79937 10.4706 5.39001 9.40554 5.39001C8.485 5.39001 7.74344 5.71359 7.17719 6.34482C6.62807 6.97604 6.3547 7.82924 6.3547 8.9029V14.1562H8.43597V9.05731C8.43597 7.98246 8.88822 7.4369 9.79281 7.4369C10.793 7.4369 11.2944 8.08408 11.2944 9.36376V12.1547H13.3634V9.36376C13.3634 8.08408 13.8646 7.4369 14.8648 7.4369C15.7694 7.4369 16.2216 7.98246 16.2216 9.05731V14.1562H18.3029V8.9029Z" />
            </svg>
        ),
    }
    const handleShare = (platform) => {
        const url = window.location.href
        const encodedUrl = encodeURIComponent(url)
        const title = encodeURIComponent(document.title) // Assuming document.title for share text

        let shareUrl = ""
        switch (platform) {
            case "Twitter":
                shareUrl = `https://x.com/intent/tweet?url=${encodedUrl}&text=${title}`
                break
            case "Threads":
                shareUrl = `https://www.threads.net/intent/post?text=${title}%20${encodedUrl}`
                break
            case "Bluesky":
                shareUrl = `https://bsky.app/intent/compose?text=${title}%20${encodedUrl}`
                break
            case "Facebook":
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
                break
            case "LinkedIn":
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
                break
            case "Pinterest":
                shareUrl = `https://pinterest.com/pin/create/button/?url=${encodedUrl}`
                break
            case "WhatsApp":
                shareUrl = `https://api.whatsapp.com/send?text=${encodedUrl}`
                break
            case "Reddit":
                shareUrl = `https://www.reddit.com/submit?url=${encodedUrl}`
                break
            case "Tumblr":
                shareUrl = `https://www.tumblr.com/widgets/share/tool?canonicalUrl=${encodedUrl}`
                break
            case "VK":
                shareUrl = `https://vk.com/share.php?url=${encodedUrl}`
                break
            case "Weibo":
                shareUrl = `https://service.weibo.com/share/share.php?url=${encodedUrl}`
                break
            case "Telegram":
                shareUrl = `https://t.me/share/url?url=${encodedUrl}`
                break
            case "LINE":
                shareUrl = `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`
                break
            case "Buffer":
                shareUrl = `https://buffer.com/add?url=${encodedUrl}`
                break
            case "Flipboard":
                shareUrl = `https://share.flipboard.com/bookmarklet/popout?v=2&url=${encodedUrl}`
                break
            case "Xing":
                shareUrl = `https://www.xing.com/social/share/spi?url=${encodedUrl}`
                break
            case "Email":
                shareUrl = `mailto:?subject=Check%20this%20out&body=${encodedUrl}`
                break
            case "Mastodon":
                shareUrl = `https://mastodon.social/share?text=${encodedUrl}`
                break
            default:
                break
        }

        if (shareUrl) {
            window.open(
                shareUrl,
                "_blank",
                "height=700,width=700,left=0,top=0,resizable=yes,scrollbars=yes,status=yes"
            )
        } else {
            // Fallback for platforms like Instagram/Snapchat/YouTube where web sharing isn't standard
            navigator.clipboard.writeText(url).then(() => {
                setCopiedPlatform(platform)
                setTimeout(() => setCopiedPlatform(null), 2000)
            })
        }
    }

    const createButton = (platform) => (
        <motion.div
            key={platform}
            onClick={() => handleShare(platform)} // ✅ Fix: Click now works!
            whileHover={{ scale: 1.05, cursor: "pointer" }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: isFluid ? "auto" : `${buttonWidth}px`,
                height: `${buttonHeight}px`,
                borderRadius: `${radius}px`,
                backgroundColor: platformColors[platform],
                margin: 0,
                gap: "12px",
                cursor: "pointer",
                flex: isFluid ? `1 0 ${buttonWidth}px` : "none",
            }}
        >
            {platformIcons[platform]}
            {showText && (
                <span style={{ color: textColor, ...font }}>
                    {copiedPlatform === platform
                        ? "Copied!"
                        : buttonText[platform]}
                </span>
            )}
        </motion.div>
    )

    return (
        <div
            style={{
                display: "flex",
                justifyContent: alignment,
                alignItems: "center",
                flexWrap: "wrap",
                gap: `${horizontalSpacing}px`,
                width: "100%",
                height: "100%", // Changed to 100% to fill container
            }}
        >
            {platforms.map((platform) => createButton(platform))}
        </div>
    )
}

SocialShareButtons.displayName = "Social Share Buttons"

addPropertyControls(SocialShareButtons, {
    platforms: {
        title: "Platforms",
        type: ControlType.Array,
        description: "Choose which social media buttons to display",
        propertyControl: {
            type: ControlType.Enum,
            options: [
                "Facebook",
                "Twitter",
                "Threads",
                "Bluesky",
                "LinkedIn",
                "Pinterest",
                "WhatsApp",
                "Reddit",
                "Tumblr",
                "VK",
                "Weibo",
                "Telegram",
                "LINE",
                "Buffer",
                "Flipboard",
                "Xing",
                "Email",
                "Mastodon",
            ],
        },
        defaultValue: ["Facebook", "Twitter", "LinkedIn", "Pinterest"],
    },
    showText: {
        title: "Show Text",
        type: ControlType.Boolean,
        defaultValue: true,
        description: "Display platform names next to icons",
    },
    styleProperties: {
        title: "Style",
        type: ControlType.Object,
        controls: {
            alignment: {
                type: ControlType.Enum,
                title: "Alignment",
                defaultValue: "center",
                options: [
                    "center",
                    "flex-start",
                    "flex-end",
                    "space-between",
                    "space-around",
                ],
                optionTitles: [
                    "Center",
                    "Left",
                    "Right",
                    "Space Between",
                    "Space Around",
                ],
                description: "Horizontal alignment of the buttons",
            },
            buttonWidth: {
                title: "Width",
                type: ControlType.Number,
                defaultValue: 172,
                min: 24,
                max: 500,
                description: "Fixed width of each button (min-width if Fluid)",
            },
            buttonHeight: {
                title: "Height",
                type: ControlType.Number,
                defaultValue: 64,
                min: 24,
                max: 300,
                description: "Height of the buttons",
            },
            radius: {
                title: "Radius",
                type: ControlType.Number,
                defaultValue: 100,
                min: 0,
                max: 500,
                description: "Corner radius of the buttons",
            },
            isFluid: {
                title: "Fluid Width",
                type: ControlType.Boolean,
                defaultValue: false,
                description: "Buttons expand to fill available space",
            },
        },
    },
    font: {
        title: "Font",
        type: ControlType.Font,
        defaultValue: {
            family: "Inter",
            size: 16,
            weight: 400,
            lineHeight: "1.5em",
        },
        controls: "extended",
        description: "Font settings for the button text",
    },
    iconColor: {
        title: "Icon Color",
        type: ControlType.Color,
        defaultValue: "#FFFFFF",
        description: "Color of the social icons",
    },
    textColor: {
        title: "Text Color",
        type: ControlType.Color,
        defaultValue: "#FFFFFF",
        description: "Color of the button text",
    },

    advancedColors: {
        title: "Colors",
        type: ControlType.Object,
        description: "Customize brand colors for each platform",
        controls: {
            facebookColor: {
                type: ControlType.Color,
                defaultValue: "#0866FF",
                title: "Facebook",
            },
            twitterColor: {
                type: ControlType.Color,
                defaultValue: "#101318",
                title: "Twitter",
            },
            threadsColor: {
                type: ControlType.Color,
                defaultValue: "#000000",
                title: "Threads",
            },
            blueskyColor: {
                type: ControlType.Color,
                defaultValue: "#0085FF",
                title: "Bluesky",
            },
            linkedInColor: {
                type: ControlType.Color,
                defaultValue: "#0A66C2",
                title: "LinkedIn",
            },
            pinterestColor: {
                type: ControlType.Color,
                defaultValue: "#E60019",
                title: "Pinterest",
            },
            whatsappColor: {
                type: ControlType.Color,
                defaultValue: "#25D366",
                title: "WhatsApp",
            },
            redditColor: {
                type: ControlType.Color,
                defaultValue: "#FF4500",
                title: "Reddit",
            },
            tumblrColor: {
                type: ControlType.Color,
                defaultValue: "#36465D",
                title: "Tumblr",
            },
            vkColor: {
                type: ControlType.Color,
                defaultValue: "#0077FF",
                title: "VK",
            },
            weiboColor: {
                type: ControlType.Color,
                defaultValue: "#E6162D",
                title: "Weibo",
            },
            telegramColor: {
                type: ControlType.Color,
                defaultValue: "#0088CC",
                title: "Telegram",
            },
            lineColor: {
                type: ControlType.Color,
                defaultValue: "#00C300",
                title: "LINE",
            },
            bufferColor: {
                type: ControlType.Color,
                defaultValue: "#231F20",
                title: "Buffer",
            },
            flipboardColor: {
                type: ControlType.Color,
                defaultValue: "#E12828",
                title: "Flipboard",
            },
            xingColor: {
                type: ControlType.Color,
                defaultValue: "#006567",
                title: "Xing",
            },
            emailColor: {
                type: ControlType.Color,
                defaultValue: "#D44638",
                title: "Email",
            },
            mastodonColor: {
                type: ControlType.Color,
                defaultValue: "#5A5AA3",
                title: "Mastodon",
            },
        },
    },

    horizontalSpacing: {
        title: "Spacing",
        type: ControlType.Number,
        defaultValue: 12,
        min: 0,
        max: 50,
        step: 1,
        description: "Space between buttons",
    },
})

export default SocialShareButtons
