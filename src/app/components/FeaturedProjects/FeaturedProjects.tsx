"use client";
import { motion } from "motion/react";
import React, { ReactNode } from "react";
import { BREAKPOINTS, MAX_WIDTH } from "@/constants/global";
import Image from "next/image";
import { FeaturedProjects as FeaturedProjectsType } from "@/models/Projects";
import useWindow from "@/hooks/useWindow";
import { featuredProjects } from "@/constants/featuredProjects";
import { cn } from "@/lib/utils";
import FlipCard from "@/components/Flip/Flip";

interface ProjectProps {
  item: FeaturedProjectsType;
  index: number;
}

function ProjectMobile({ item, index }: ProjectProps) {
  const { isLargeMobile } = useWindow();
  return (
    <div data-scroll data-scroll-speed={index * 0.1}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl !mx-auto text-center"
      >
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className={cn("text-lg md:text-xl leading-relaxed text-center")}
        >
          {item.title}
        </motion.p>
        <Image
          src={item.image}
          alt={item.title}
          width={isLargeMobile.value ? 500 : 300}
          height={isLargeMobile.value ? 500 : 300}
          className="w-full h-auto"
        />
      </motion.div>
    </div>
  );
}

function ProjectDesktop({ item }: { item: ProjectProps["item"] }) {
  const { title, image, description } = item;

  const Container = ({
    children,
    className,
  }: {
    children: ReactNode;
    className?: string;
  }) => {
    return (
      <motion.button
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={cn(
          "flex flex-col items-center w-full h-full cursor-pointer transition-all duration-300",
          "focus:outline-none",
          className
        )}
      >
        {children}
      </motion.button>
    );
  };

  return (
    <motion.div className="flex items-center justify-center w-2xs h-96 rounded-xl">
      <FlipCard
        front={
          <Container className="bg-gray-50 !p-4 focus:bg-gray-100 justify-center gap-4">
            <p className="text-2xl">{title}</p>
            <p>{description}</p>
          </Container>
        }
        back={
          <Container className="bg-[var(--bg-primary-accent)] text-[var(--text-primary-accent)] !px-4">
            <p className="text-2xl">{title}</p>
          </Container>
        }
        classNames={{
          base: "rounded-xl",
          frontContainer: "rounded-xl overflow-hidden",
          backContainer: "rounded-xl overflow-hidden",
        }}
      />
    </motion.div>
  );
}

function Project({ item, index }: ProjectProps) {
  const { isTablet } = useWindow();
  return (
    <>
      {isTablet.value ? (
        <ProjectMobile item={item} index={index} />
      ) : (
        <ProjectDesktop item={item} />
      )}
    </>
  );
}

function FeaturedProjects() {
  const { width, isLargeMobile, isTablet } = useWindow();

  const products =
    width.value < BREAKPOINTS.laptop
      ? featuredProjects.slice(0, 2)
      : featuredProjects;

  return (
    <div
      className={cn(
        "grid gap-4 w-full !mx-auto",
        isLargeMobile.value
          ? "grid-cols-1"
          : isTablet.value
          ? "grid-cols-2"
          : "grid-cols-[repeat(3,_18rem)] !py-2 !px-16 gap-8 place-content-center"
      )}
      style={{ maxWidth: MAX_WIDTH }}
    >
      {products.map((product, index) => (
        <Project key={product.id} item={product} index={index} />
      ))}
    </div>
  );
}

export default FeaturedProjects;
