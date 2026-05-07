class Api::CollectionsController < ApplicationController
  before_action :set_collection, only: [:show, :update, :destroy]

  def index
    collections = Collection.all.includes(:spendings)
    collections.each(&:rollover_if_needed)
    render json: Collection.all.includes(:spendings).as_json(methods: [:amount_left, :progress, :days_left])
  end

  def show
    render json: @collection.as_json(methods: [:amount_left, :progress, :days_left], include: { spendings: { include: :person } })
  end

  def create
    collection = Collection.new(collection_params)
    if collection.save
      render json: collection, status: :created
    else
      render json: { errors: collection.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @collection.update(collection_params)
      render json: @collection
    else
      render json: { errors: @collection.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @collection.destroy
    head :no_content
  end

  private

  def set_collection
    @collection = Collection.includes(spendings: :person).find(params[:id])
  end

  def collection_params
    params.require(:collection).permit(:title, :amount, :period, :start_date, :collection_type)
  end
end
