import * as React from "react"
import {
    Frame,
    useMotionValue,
    useTransform,
    motion,
    animate,
    addPropertyControls,
    ControlType,
} from "framer"

/**
 * BEFORE AFTER SLIDER
 * Fully responsive with default size
 *
 * @framerDisableUnlink
 *
 * @framerIntrinsicWidth 600
 * @framerIntrinsicHeight 500
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 */
function BeforeAfterSlider(props) {
    return (
        <Frame
            width="100%"
            height="100%"
            background="transparent"
            style={{
                position: "relative",
                overflow: "hidden",
            }}
        >
            <SliderContent {...props} />
        </Frame>
    )
}

function SliderContent({
    beforeImage = "",
    afterImage = "",
    initialSliderPosition = 0.11,
    isVertical = false,
    borderRadius = 12,
    showLabels = true,
    labelBackgroundColor = "rgba(0, 0, 0, 0.6)",
    labelTextColor = "#FFFFFF",
    labelBlur = 5,
    beforeLabelText = "BEFORE",
    afterLabelText = "AFTER",
}) {
    const containerRef = React.useRef(null)
    const position = useMotionValue(0)

    const [fontSize, setFontSize] = React.useState("16px") // State for font size

    React.useEffect(() => {
        const updateSizes = (entries) => {
            for (let entry of entries) {
                if (entry.target) {
                    const { width, height } = entry.contentRect

                    const baseSize = Math.min(width, height) // Use the smaller dimension

                    // Update font size (clamped between 14px and 18px)
                    const calculatedFontSize = baseSize * 0.04 // 4% of the smaller dimension
                    setFontSize(
                        `${Math.min(Math.max(calculatedFontSize, 14), 18)}px`
                    )
                }
            }
        }

        const observer = new ResizeObserver(updateSizes)

        if (containerRef.current) {
            observer.observe(containerRef.current)
        }

        return () => {
            if (containerRef.current) {
                observer.unobserve(containerRef.current)
            }
        }
    }, [])

    React.useEffect(() => {
        if (containerRef.current) {
            const containerSize = isVertical
                ? containerRef.current.offsetHeight
                : containerRef.current.offsetWidth
            position.set(containerSize * initialSliderPosition)
        }
    }, [initialSliderPosition, isVertical])

    const clipPath = useTransform(position, (val) =>
        isVertical ? `inset(${val}px 0 0 0)` : `inset(0 0 0 ${val}px)`
    )

    const beforeTagOpacity = useTransform(position, (val) => {
        if (!containerRef.current || !showLabels) return 0
        const size = isVertical
            ? containerRef.current.offsetHeight
            : containerRef.current.offsetWidth
        return val / size > 0.1 ? 1 : 0
    })

    const afterTagOpacity = useTransform(position, (val) => {
        if (!containerRef.current || !showLabels) return 0
        const size = isVertical
            ? containerRef.current.offsetHeight
            : containerRef.current.offsetWidth
        return val / size < 0.9 ? 1 : 0
    })

    const handleContainerClick = (event) => {
        if (containerRef.current) {
            const bounds = containerRef.current.getBoundingClientRect()
            const clickPosition = isVertical
                ? event.clientY - bounds.top
                : event.clientX - bounds.left

            animate(position, clickPosition, {
                type: "spring",
                stiffness: 200,
                damping: 25,
            })
        }
    }

    if (!beforeImage && !afterImage) {
        return (
            <div
                ref={containerRef}
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#F0F6FF",
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: `${borderRadius}px`,
                }}
            >
                <p
                    style={{
                        color: "#000000",
                        fontSize: fontSize, // Dynamic font size
                        fontWeight: "500",
                        margin: "0",
                        textAlign: "center",
                    }}
                >
                    Upload 2 Images to Continue
                </p>
            </div>
        )
    }

    if (!beforeImage || !afterImage) {
        const image = beforeImage || afterImage
        return (
            <div
                ref={containerRef}
                style={{
                    width: "100%",
                    height: "100%",
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: `${borderRadius}px`,
                }}
            >
                <div
                    style={{
                        backgroundImage: `url(${image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                    }}
                />
            </div>
        )
    }

    return (
        <div
            ref={containerRef}
            style={{
                width: "100%",
                height: "100%",
                position: "relative",
                overflow: "hidden",
                borderRadius: `${borderRadius}px`,
            }}
            onClick={handleContainerClick}
        >
            {/* After Image */}
            <div
                style={{
                    backgroundImage: `url(${beforeImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                }}
            />

            {/* Before Image */}
            <motion.div
                style={{
                    backgroundImage: `url(${afterImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    clipPath: clipPath,
                }}
            />

            {/* AFTER Label */}
            {showLabels && (
                <motion.div
                    style={{
                        position: "absolute",
                        top: isVertical ? "20px" : "unset",
                        bottom: isVertical ? "unset" : "20px",
                        left: "20px",
                        background: labelBackgroundColor,
                        color: labelTextColor,
                        padding: "5px 10px",
                        borderRadius: "5px",
                        fontSize: "12px",
                        fontWeight: "bold",
                        textTransform: "uppercase",
                        opacity: beforeTagOpacity,
                        transition: "opacity 0.3s ease",
                        backdropFilter: `blur(${labelBlur}px)`,
                        WebkitBackdropFilter: `blur(${labelBlur}px)`,
                    }}
                >
                    {afterLabelText}
                </motion.div>
            )}
            {/* BEFORE Label */}
            {showLabels && (
                <motion.div
                    style={{
                        position: "absolute",
                        bottom: "20px",
                        right: "20px",
                        background: labelBackgroundColor,
                        color: labelTextColor,
                        padding: "5px 10px",
                        borderRadius: "5px",
                        fontSize: "12px",
                        fontWeight: "bold",
                        textTransform: "uppercase",
                        opacity: afterTagOpacity,
                        transition: "opacity 0.3s ease",
                        backdropFilter: `blur(${labelBlur}px)`,
                        WebkitBackdropFilter: `blur(${labelBlur}px)`,
                    }}
                >
                    {beforeLabelText}
                </motion.div>
            )}

            {/* Slider Handle */}
            <SliderHandle
                position={position}
                containerRef={containerRef}
                isVertical={isVertical}
            />
        </div>
    )
}

function SliderHandle({ position, containerRef, isVertical }) {
    const handleSize = 40
    const lineThickness = 4

    return (
        <motion.div
            drag={isVertical ? "y" : "x"}
            dragConstraints={containerRef}
            dragElastic={0}
            style={{
                [isVertical ? "y" : "x"]: position,
                position: "absolute",
                top: isVertical ? `${-lineThickness / 2}px` : "0",
                bottom: isVertical ? `${-lineThickness / 2}px` : "0",
                left: isVertical ? "0" : `${-lineThickness / 2}px`,
                right: isVertical ? "0" : `${-lineThickness / 2}px`,
                width: isVertical ? "100%" : `${lineThickness}px`,
                height: isVertical ? `${lineThickness}px` : "100%",
                background: "rgba(255, 255, 255, 0.4)",
                cursor: isVertical ? "ns-resize" : "ew-resize",
            }}
            transition={{
                type: "spring",
                stiffness: 200,
                damping: 25,
            }}
        >
            <div
                style={{
                    width: `${handleSize}px`,
                    height: `${handleSize}px`,
                    borderRadius: "50%",
                    background: "rgba(0, 0, 0, 0.6)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: `translate(-50%, -50%) rotate(${isVertical ? "0deg" : "90deg"
                        })`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        height: "60%",
                    }}
                >
                    {/* Up Arrow */}
                    <div
                        style={{
                            width: 0,
                            height: 0,
                            borderLeft: "6px solid transparent",
                            borderRight: "6px solid transparent",
                            borderBottom: "8px solid #FFF",
                        }}
                    />
                    {/* Down Arrow */}
                    <div
                        style={{
                            width: 0,
                            height: 0,
                            borderLeft: "6px solid transparent",
                            borderRight: "6px solid transparent",
                            borderTop: "8px solid #FFF",
                        }}
                    />
                </div>
            </div>
        </motion.div>
    )
}

// Add property controls for Framer UI customization
addPropertyControls(BeforeAfterSlider, {
    beforeImage: {
        type: ControlType.Image,
        title: "Image 1",
    },
    afterImage: {
        type: ControlType.Image,
        title: "Image 2",
    },
    initialSliderPosition: {
        type: ControlType.Number,
        title: "Initial Position",
        defaultValue: 0.11,
        min: 0,
        max: 1,
        step: 0.01,
        description:
            "Starting position of the slider (0 = left/top, 1 = right/bottom)",
    },
    isVertical: {
        type: ControlType.Boolean,
        title: "Vertical Slider",
        defaultValue: false,
        description:
            "Toggle between horizontal and vertical slider orientation",
    },
    borderRadius: {
        type: ControlType.Number,
        title: "Radius",
        defaultValue: 0,
        min: 0,
        description: "Corner radius for the component container",
    },
    showLabels: {
        type: ControlType.Boolean,
        title: "Show Labels",
        defaultValue: true,
        description: "Use it to show or hide labels",
    },
    labelBackgroundColor: {
        type: ControlType.Color,
        title: "Label Background",
        defaultValue: "rgba(0, 0, 0, 0.6)",
    },
    labelTextColor: {
        type: ControlType.Color,
        title: "Text Color",
        defaultValue: "#FFFFFF",
    },
    labelBlur: {
        type: ControlType.Number,
        title: "Label Blur",
        defaultValue: 5,
        min: 0,
        max: 10,
        description: "Amount of blur effect applied to label backgrounds",
    },
    beforeLabelText: {
        type: ControlType.String,
        title: "Right Label",
        defaultValue: "BEFORE",
    },
    afterLabelText: {
        type: ControlType.String,
        title: "Left Label",
        defaultValue: "AFTER",
    },
})

// Set display name for Framer UI
BeforeAfterSlider.displayName = "Before After Slider"

export default BeforeAfterSlider
