import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaLinkedin,
  FaRegCalendarAlt,
  FaRegNewspaper,
  FaUser,
} from "react-icons/fa";
import { useNewsletterStore } from "../../store/newsLetter";

const formatDate = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
};

export default function NewsletterDetail() {
  const { id } = useParams();
  const {
    singleNewsletter: item,
    loading,
    error,
    fetchNewsletterById,
    clearSingleNewsletter,
  } = useNewsletterStore();

  const [fetchedId, setFetchedId] = useState(null);

  useEffect(() => {
    let active = true;
    fetchNewsletterById(id).finally(() => active && setFetchedId(id));
    return () => {
      active = false;
      clearSingleNewsletter();
    };
  }, [id, fetchNewsletterById, clearSingleNewsletter]);

  const backLink = (
    <Link
      to="/newsletter"
      className="inline-flex items-center gap-2 text-sm font-semibold text-brandPrimary dark:text-brandAccent hover:underline"
    >
      <FaArrowLeft className="text-xs" />
      Back to Newsletters
    </Link>
  );

  if (loading || fetchedId !== id) {
    return (
      <div className="min-h-screen py-32 text-center bg-bgLight dark:bg-bgDark text-brandNavy/60 dark:text-gray-400">
        Loading newsletter...
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="min-h-screen py-32 text-center bg-bgLight dark:bg-bgDark text-brandNavy/70 dark:text-gray-400">
        <p className="mb-6">
          {error ? `Failed to load newsletter: ${error}` : "Newsletter not found."}
        </p>
        {backLink}
      </div>
    );
  }

  const dateLabel = formatDate(item.newsDate || item.createdAt || item._createdAt);

  return (
    <div className="min-h-screen overflow-x-hidden transition-colors duration-300 bg-bgLight dark:bg-bgDark text-brandDark dark:text-white">
      <Helmet>
        <title>{`${item.title} | RiskMan Newsletter`}</title>
        {item.description && (
          <meta name="description" content={item.description.slice(0, 160)} />
        )}
        <link rel="canonical" href={`https://www.riskman.in/newsletter/${item._id}`} />
      </Helmet>

      <section className="relative py-12 md:py-16">
        <div className="container max-w-4xl">
          <div className="mb-8">{backLink}</div>

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden border rounded-3xl bg-surfaceLight dark:bg-surfaceDark border-borderLight dark:border-borderDark"
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                className="object-cover w-full aspect-video"
              />
            ) : (
              <div className="flex items-center justify-center w-full aspect-video bg-gradient-to-br from-brandPrimary/20 to-brandAccent/20">
                <FaRegNewspaper className="text-6xl text-brandPrimary/40 dark:text-brandAccent/40" />
              </div>
            )}

            <div className="p-7 md:p-12">
              <div className="flex flex-wrap items-center gap-5 mb-6 text-sm font-medium text-brandNavy/60 dark:text-gray-400">
                {dateLabel && (
                  <span className="inline-flex items-center gap-2">
                    <FaRegCalendarAlt /> {dateLabel}
                  </span>
                )}
                {item.username && (
                  <span className="inline-flex items-center gap-2">
                    <FaUser /> {item.username}
                  </span>
                )}
              </div>

              <h1 className="mb-8 text-2xl font-bold leading-tight md:text-4xl font-heading text-brandDark dark:text-white">
                {item.title}
              </h1>

              {item.description && (
                <div className="text-base md:text-lg leading-relaxed whitespace-pre-line text-brandNavy/80 dark:text-gray-300">
                  {item.description}
                </div>
              )}

              {item.linkdinUrl && (
                <div className="pt-8 mt-10 border-t border-borderLight dark:border-borderDark">
                  <a
                    href={item.linkdinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-7 py-3.5 text-sm font-bold text-white transition-all rounded-full shadow-lg bg-[#0A66C2] hover:bg-[#004182]"
                  >
                    <FaLinkedin className="text-lg" />
                    Read full article on LinkedIn
                  </a>
                </div>
              )}
            </div>
          </motion.article>
        </div>
      </section>
    </div>
  );
}
