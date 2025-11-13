'use client';
import React, { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Eye, AlertTriangle, Trash2, Star } from 'lucide-react';
import Image from 'next/image';
import WarningMessageModal from '../_components/ReviewsAndRatings/WarningMessageModal';
import { useGetAllReviewsQuery } from '@/rtk/features/all-apis/review-and-rating/reviewAndRating';
import { Skeleton } from '@/components/ui/skeleton';

export default function ReviewsRatings() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ Fetch data via RTK Query
  const { data, isLoading, isError } = useGetAllReviewsQuery();

  // Safely get reviews array from API response
  const reviewsData = Array.isArray(data?.data) ? data.data : [];

  // Filter reviews based on search and filters
  const filteredReviews = useMemo(() => {
    return reviewsData.filter(review => {
      const reviewerName = review.reviewer?.name || '';
      const serviceProvider = review.serviceProvider || '';
      const reviewContent = review.review?.content || '';

      const matchesSearch =
        reviewerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        serviceProvider.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reviewContent.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesProvider =
        selectedProvider === 'all' || serviceProvider === selectedProvider;
      const matchesRating =
        selectedRating === 'all' ||
        review.rating?.toString() === selectedRating;

      return matchesSearch && matchesProvider && matchesRating;
    });
  }, [reviewsData, searchTerm, selectedProvider, selectedRating]);

  // Get unique providers for filter
  const uniqueProviders = useMemo(() => {
    return [...new Set(reviewsData.map(r => r.serviceProvider))];
  }, [reviewsData]);

  const handleModerationAction = (reviewId, action) => {
    console.log(`Action: ${action} on review: ${reviewId}`);
    // TODO: implement moderation API calls
  };

  const handleAddProvider = providerData => {
    console.log('Adding new provider:', providerData);
    // TODO: implement modal submit logic
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">
          <div className="flex items-center space-x-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-500">Failed to load reviews.</div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 bg-white rounded-lg p-6 border border-[#E9E9E9]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        <h1 className="text-lg font-semibold">
          Reviews ({filteredReviews.length})
        </h1>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <Input
            type="text"
            placeholder="search users..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full sm:w-64"
          />

          <Select value={selectedProvider} onValueChange={setSelectedProvider}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="All Providers" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Providers</SelectItem>
              {uniqueProviders.map(provider => (
                <SelectItem key={provider} value={provider}>
                  {provider}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedRating} onValueChange={setSelectedRating}>
            <SelectTrigger className="w-full sm:w-32">
              <SelectValue placeholder="All Ratings" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ratings</SelectItem>
              <SelectItem value="5">5 Stars</SelectItem>
              <SelectItem value="4">4 Stars</SelectItem>
              <SelectItem value="3">3 Stars</SelectItem>
              <SelectItem value="2">2 Stars</SelectItem>
              <SelectItem value="1">1 Star</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map(review => (
          <div
            key={review.id}
            className="bg-white border-b-2 border-[#777980]/40 py-4"
          >
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Left Side - Reviewer Info and Review Content */}
              <div className="flex-1 space-y-4">
                {/* Reviewer Details */}
                <div className="flex items-start gap-4">
                  <Image
                    src={review.reviewer?.avatar || '/default-avatar.png'}
                    alt={review.reviewer?.name || 'User'}
                    className="w-12 h-12 rounded-full object-cover"
                    width={48}
                    height={48}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {review.reviewer?.name || 'Unknown'}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {review.reviewer?.userId || 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Service Provider */}
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    Service Provider
                  </p>
                  <p className="text-sm text-gray-900">
                    {review.serviceProvider || 'N/A'}
                  </p>
                </div>

                {/* Review Content */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 mb-2">
                    {review.review?.title}
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {review.review?.content}
                  </p>
                </div>
              </div>

              {/* Right Side */}
              <div className="md:text-right text-center space-y-2">
                <div className="flex items-center md:justify-end justify-center gap-1">
                  <span className="text-lg font-semibold">{review.rating}</span>
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                </div>
                <p className="text-sm text-gray-600">{review.serviceType}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            </div>

            {/* Moderation Actions */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-5 w-full mt-5">
              <div className="flex flex-col sm:flex-row gap-5">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleModerationAction(review.id, 'hide')}
                  className="text-blue-600 cursor-pointer border-blue-200 hover:bg-blue-50"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Hide
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setIsModalOpen(true)}
                  className="text-yellow-600 cursor-pointer border-yellow-200 hover:bg-yellow-50"
                >
                  <AlertTriangle className="w-4 h-4 mr-1" />
                  Send Warning
                </Button>
              </div>

              <div className="flex items-end justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleModerationAction(review.id, 'remove')}
                  className="text-red-600 cursor-pointer border-red-200 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-1 " />
                  Remove
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Warning Message Modal */}
      <WarningMessageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddProvider}
      />

      {/* Empty State */}
      {filteredReviews.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">
            No reviews found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
}
