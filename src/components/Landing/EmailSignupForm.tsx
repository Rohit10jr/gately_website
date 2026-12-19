import { useState } from "react";

export const EmailSignupForm = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  const [submitted, setSubmitted] = useState(false);

  // Demo only: the email is not stored or sent anywhere.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-secondary-foreground">
        {description}
      </p>
      {submitted ? (
        <p className="mx-auto mt-10 max-w-md text-sm font-semibold text-accent">
          Thanks for subscribing!
        </p>
      ) : (
        <form
          className="mx-auto mt-10 flex max-w-md gap-x-4"
          onSubmit={handleSubmit}
        >
          <label htmlFor="email-address" className="sr-only">
            Email address
          </label>
          <input
            id="email-address"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="min-w-0 flex-auto rounded-md border-0 bg-overlay/5 px-3.5 py-2 text-foreground shadow-sm ring-1 ring-inset ring-overlay/10 focus:ring-2 focus:ring-inset focus:ring-foreground sm:text-sm sm:leading-6"
            placeholder="Enter your email"
          />
          <button
            type="submit"
            className="flex-none rounded-md bg-gray-900 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
};
