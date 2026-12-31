import { createBrowserRouter } from 'react-router'
import { RootLayout } from './components/layouts/RootLayout'
import { SectionPlaceholderPage } from './components/ui/SectionPlaceholderPage'
import { ROUTES } from './constants/company'
import { HomePage } from './modules/home'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: ROUTES.home,
        element: <HomePage />,
      },
      {
        path: ROUTES.walks,
        element: (
          <SectionPlaceholderPage
            eyebrow="The collection　 /　 01"
            title="Karnataka"
            accent="on foot."
            description="A few hours, a local storyteller, and a different view of the city. Full walks listing is ready to plug into this route."
          />
        ),
      },
      {
        path: ROUTES.walkDetail,
        element: (
          <SectionPlaceholderPage
            eyebrow="Walks　 /　 Bengaluru"
            title="The flower"
            accent="market walk."
            description="Walk through Bengaluru's busiest flower market with Meera from 7 am."
          />
        ),
      },
      {
        path: ROUTES.tours,
        element: (
          <SectionPlaceholderPage
            eyebrow="The collection　 /　 02"
            title="Beyond"
            accent="the city."
            description="Day trips and longer journeys from Bengaluru across heritage towns and coffee highlands."
          />
        ),
      },
      {
        path: ROUTES.tourDetail,
        element: (
          <SectionPlaceholderPage
            eyebrow="Tours　 /　 Hampi"
            title="Temples of"
            accent="Hampi."
            description="A two-day guided journey from Bengaluru through the stone corridors of Hampi."
          />
        ),
      },
      {
        path: ROUTES.destinations,
        element: (
          <SectionPlaceholderPage
            eyebrow="The destination collection"
            title="Through"
            accent="four doors."
            description="Explore Hampi, Coorg, Bengaluru, and Mysuru with local guides."
          />
        ),
      },
      {
        path: `${ROUTES.destinations}:slug/`,
        element: (
          <SectionPlaceholderPage
            eyebrow="Destination"
            title="Explore"
            accent="Karnataka."
            description="Curated walks, overnight tours, and local notes for this destination."
            showParams
          />
        ),
      },
      {
        path: ROUTES.ourStory,
        element: (
          <SectionPlaceholderPage
            eyebrow="Our story"
            title="Local stories,"
            accent="shared slowly."
            description="We partner with local historians, naturalists, and market regulars across Karnataka."
          />
        ),
      },
      {
        path: ROUTES.guides,
        element: (
          <SectionPlaceholderPage
            eyebrow="Local voices"
            title="Meet our"
            accent="guides."
            description="Follow storytellers who know every courtyard, coffee trail, and morning market."
          />
        ),
      },
      {
        path: ROUTES.guestStories,
        element: (
          <SectionPlaceholderPage
            eyebrow="Guest stories"
            title="Notes from"
            accent="the road."
            description="Reflections from travellers who walked Karnataka with our guides."
          />
        ),
      },
      {
        path: ROUTES.journal,
        element: (
          <SectionPlaceholderPage
            eyebrow="The journal"
            title="Field notes &"
            accent="essays."
            description="Dispatches on seasons, architecture, food, and slow travel across Karnataka."
          />
        ),
      },
      {
        path: ROUTES.privateTrip,
        element: (
          <SectionPlaceholderPage
            eyebrow="For your group"
            title="Prefer a"
            accent="private trip?"
            description="Tell us your dates and group size, and a local guide will tailor the route."
          />
        ),
      },
      {
        path: ROUTES.contact,
        element: (
          <SectionPlaceholderPage
            eyebrow="Get in touch"
            title="Say"
            accent="hello."
            description="Ask about a meeting point, route, or existing reservation."
          />
        ),
      },
      {
        path: ROUTES.help,
        element: (
          <SectionPlaceholderPage
            eyebrow="Field notes"
            title="Frequently asked"
            accent="questions."
            description="Answers on meeting points, languages, private departures, and changes."
          />
        ),
      },
      {
        path: ROUTES.booking,
        element: (
          <SectionPlaceholderPage
            eyebrow="Reservations"
            title="Book your"
            accent="departure."
            description="Choose your experience, preferred date, and traveller count."
          />
        ),
      },
      {
        path: ROUTES.manageBooking,
        element: (
          <SectionPlaceholderPage
            eyebrow="Manage booking"
            title="Find a"
            accent="reservation."
            description="Review departure details or request a date change for an existing booking."
          />
        ),
      },
      {
        path: ROUTES.search,
        element: (
          <SectionPlaceholderPage
            eyebrow="Search"
            title="Find"
            accent="experiences."
            description="Matching walks and guided tours for your selected preferences."
            showSearchSummary
          />
        ),
      },
      {
        path: ROUTES.privacy,
        element: (
          <SectionPlaceholderPage
            eyebrow="Policies"
            title="Privacy"
            accent="policy."
            description="How traveller details and inquiries are handled."
          />
        ),
      },
      {
        path: ROUTES.terms,
        element: (
          <SectionPlaceholderPage
            eyebrow="Policies"
            title="Terms &"
            accent="conditions."
            description="Booking conditions and participation guidelines for walks and tours."
          />
        ),
      },
      {
        path: ROUTES.cancellations,
        element: (
          <SectionPlaceholderPage
            eyebrow="Policies"
            title="Changes &"
            accent="cancellations."
            description="How to request a date change or cancellation before departure."
          />
        ),
      },
      {
        path: '*',
        element: (
          <SectionPlaceholderPage
            eyebrow="404"
            title="Page not"
            accent="found."
            description="The page you requested could not be found. Return to the living atlas to explore walks and tours."
          />
        ),
      },
    ],
  },
])
