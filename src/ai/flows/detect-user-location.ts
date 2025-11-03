'use server';

/**
 * @fileOverview Automatically detects the user's location using their IP address.
 *
 * - detectUserLocation - A function that detects the user's location.
 * - DetectUserLocationInput - The input type for the detectUserLocation function.
 * - DetectUserLocationOutput - The return type for the detectUserLocation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectUserLocationInputSchema = z.object({
  ipAddress: z
    .string()
    .optional()
    .describe('The IP address of the user. If not provided, server IP is used.'),
});
export type DetectUserLocationInput = z.infer<typeof DetectUserLocationInputSchema>;

const DetectUserLocationOutputSchema = z.object({
  city: z.string().describe('The city of the user.'),
  country: z.string().describe('The country of the user.'),
  timezone: z.string().describe('The timezone of the user.'),
});
export type DetectUserLocationOutput = z.infer<typeof DetectUserLocationOutputSchema>;

export async function detectUserLocation(input: DetectUserLocationInput): Promise<DetectUserLocationOutput> {
  return detectUserLocationFlow(input);
}

const getLocationFromIp = ai.defineTool({
  name: 'getLocationFromIp',
  description: 'Get the location (city, country, timezone) from an IP address.',
  inputSchema: z.object({
    ipAddress: z.string().describe('The IP address to lookup.'),
  }),
  outputSchema: z.object({
    city: z.string().describe('The city of the IP address.'),
    country: z.string().describe('The country of the IP address.'),
    timezone: z.string().describe('The timezone of the IP address.'),
  }),
},
async (input) => {
  try {
    const response = await fetch(`http://ip-api.com/json/${input.ipAddress}`);
    if (!response.ok) {
      // Fallback for local development or if the API fails
      return {
        city: 'Mountain View',
        country: 'USA',
        timezone: 'America/Los_Angeles',
      };
    }
    const data = await response.json();
    return {
      city: data.city || 'Unknown',
      country: data.country || 'Unknown',
      timezone: data.timezone || 'UTC',
    };
  } catch (error) {
    console.error('Error fetching geolocation:', error);
    return {
      city: 'Mountain View',
      country: 'USA',
      timezone: 'America/Los_Angeles',
    };
  }
});

const detectUserLocationFlow = ai.defineFlow(
  {
    name: 'detectUserLocationFlow',
    inputSchema: DetectUserLocationInputSchema,
    outputSchema: DetectUserLocationOutputSchema,
  },
  async input => {
    const location = await getLocationFromIp({
      ipAddress: input.ipAddress ?? '', // Use an empty string for the API to use the request IP
    });
    return location;
  }
);
